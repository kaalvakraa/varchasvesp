package `in`.varchasv.varchasv

import android.app.Activity
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.ServiceConnection
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.Message
import android.os.Messenger
import android.os.ParcelFileDescriptor
import io.flutter.plugin.common.EventChannel
import java.io.File
import java.io.FileOutputStream
import java.io.IOException
import java.util.concurrent.Executors

internal class SharedPdfIntake(private val activity: Activity) : EventChannel.StreamHandler {
    private val main = Handler(Looper.getMainLooper())
    private val copyWorker = Executors.newSingleThreadExecutor()
    private var events: EventChannel.EventSink? = null
    private var pending: Map<String, String>? = null
    private var active: Attempt? = null
    private var copying = false

    override fun onListen(arguments: Any?, sink: EventChannel.EventSink) {
        events = sink
        pending?.let(sink::success)
        pending = null
    }

    override fun onCancel(arguments: Any?) {
        events = null
    }

    private fun publish(result: Map<String, String>) {
        if (events == null) pending = result else events?.success(result)
    }

    @Suppress("DEPRECATION")
    fun accept(intent: Intent) {
        if (intent.action != Intent.ACTION_SEND || intent.type != "application/pdf") return
        if (active != null || copying) return
        if (Build.VERSION.SDK_INT < 35) {
            publish(mapOf("error" to "unsupported"))
            return
        }
        val uri = try {
            intent.getParcelableExtra<Uri>(Intent.EXTRA_STREAM)
        } catch (_: RuntimeException) {
            null
        }
        if (uri?.scheme != "content" || uri.authority.isNullOrBlank() ||
            (intent.flags and Intent.FLAG_GRANT_READ_URI_PERMISSION) == 0 ||
            (intent.clipData?.itemCount ?: 0) > 1) {
            publish(mapOf("error" to "unreadable"))
            return
        }
        val attempt = Attempt()
        active = attempt
        copying = true
        main.postDelayed(attempt.timeout, 5_000)
        copyWorker.execute {
            var descriptor: ParcelFileDescriptor? = null
            val error = try {
                descriptor = copyPdf(uri)
                null
            } catch (_: SizeLimit) {
                "too_large"
            } catch (_: Exception) {
                "unreadable"
            }
            main.post {
                copying = false
                val input = descriptor
                if (active !== attempt) input?.close()
                else if (input == null) attempt.finish(mapOf("error" to (error ?: "unreadable")))
                else attempt.start(input)
            }
        }
    }

    fun close() {
        events = null
        pending = null
        active?.finish(null)
        copyWorker.shutdownNow()
    }

    private fun copyPdf(uri: Uri): ParcelFileDescriptor {
        val temp = File.createTempFile("shared-pdf-", null, activity.cacheDir)
        try {
            FileOutputStream(temp).use { output ->
                val inputFile = ParcelFileDescriptor.open(temp, ParcelFileDescriptor.MODE_READ_ONLY)
                try {
                    // The two open descriptors retain the file without a path in the cache.
                    if (!temp.delete()) throw IOException("Could not unlink temporary PDF")
                    val source = activity.contentResolver.openInputStream(uri) ?: throw IOException("Missing PDF")
                    source.use { input ->
                        val magic = input.readNBytes(5)
                        if (!magic.contentEquals("%PDF-".toByteArray(Charsets.US_ASCII))) throw IOException("Invalid PDF")
                        output.write(magic)
                        val buffer = ByteArray(32 * 1024)
                        var size = magic.size
                        while (true) {
                            val count = input.read(buffer)
                            if (count < 0) break
                            size += count
                            if (size > 10 * 1024 * 1024) throw SizeLimit()
                            output.write(buffer, 0, count)
                        }
                    }
                    return inputFile
                } catch (error: Exception) {
                    inputFile.close()
                    throw error
                }
            }
        } finally {
            temp.delete()
        }
    }

    private class SizeLimit : IOException()

    private inner class Attempt : ServiceConnection {
        var bound = false
        var file: ParcelFileDescriptor? = null
        val timeout = Runnable { finish(mapOf("error" to "timeout")) }

        fun start(descriptor: ParcelFileDescriptor) {
            file = descriptor
            bound = try {
                activity.bindService(Intent(activity, SharedPdfReaderService::class.java), this, Context.BIND_AUTO_CREATE)
            } catch (_: RuntimeException) {
                false
            }
            if (!bound) finish(mapOf("error" to "unreadable"))
        }

        override fun onServiceConnected(name: ComponentName, service: IBinder) {
            if (active !== this) return
            val reply = Messenger(Handler(Looper.getMainLooper()) { message ->
                val text = message.data.getString("text")
                val error = message.data.getString("error") ?: "unreadable"
                finish(if (text == null) mapOf("error" to error) else mapOf("text" to text))
                true
            })
            try {
                Messenger(service).send(Message.obtain().apply {
                    replyTo = reply
                    data = Bundle().apply { putParcelable("pdf", file) }
                })
            } catch (_: android.os.RemoteException) {
                finish(mapOf("error" to "unreadable"))
            }
        }

        override fun onServiceDisconnected(name: ComponentName) = finish(mapOf("error" to "unreadable"))
        override fun onNullBinding(name: ComponentName) = finish(mapOf("error" to "unreadable"))
        override fun onBindingDied(name: ComponentName) = finish(mapOf("error" to "unreadable"))

        fun finish(result: Map<String, String>?) {
            if (active !== this) return
            active = null
            main.removeCallbacks(timeout)
            if (bound) activity.unbindService(this)
            file?.close()
            if (result != null) publish(result)
        }
    }
}
