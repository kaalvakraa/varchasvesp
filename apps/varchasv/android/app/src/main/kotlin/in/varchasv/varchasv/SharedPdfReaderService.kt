package `in`.varchasv.varchasv

import android.app.Service
import android.content.Intent
import android.graphics.pdf.PdfRenderer
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.HandlerThread
import android.os.IBinder
import android.os.Message
import android.os.Messenger
import android.os.ParcelFileDescriptor

/** Only the anonymous input descriptor crosses into this isolated process. */
class SharedPdfReaderService : Service() {
    private val worker = HandlerThread("shared-pdf-reader")
    private lateinit var inbox: Messenger

    override fun onCreate() {
        super.onCreate()
        worker.start()
        inbox = Messenger(Handler(worker.looper) { message ->
            val result = read(message.data)
            try {
                message.replyTo?.send(Message.obtain().apply { data = result })
            } catch (_: android.os.RemoteException) {
                // The activity already closed or timed out.
            }
            true
        })
    }

    override fun onBind(intent: Intent?): IBinder = inbox.binder

    override fun onDestroy() {
        worker.quitSafely()
        super.onDestroy()
    }

    private fun read(input: Bundle): Bundle {
        val result = Bundle()
        if (Build.VERSION.SDK_INT < 35) {
            result.putString("error", "unsupported")
            return result
        }
        val file = input.getParcelable("pdf", ParcelFileDescriptor::class.java)
        if (file == null) {
            result.putString("error", "unreadable")
            return result
        }
        try {
            val renderer = try {
                PdfRenderer(file)
            } catch (error: Exception) {
                file.close()
                throw error
            }
            renderer.use { pdf ->
                if (pdf.pageCount > 20) {
                    result.putString("error", "too_large")
                    return result
                }
                val text = StringBuilder()
                for (index in 0 until pdf.pageCount) {
                    pdf.openPage(index).use { page ->
                        for (block in page.textContents) {
                            if (block.text.length > 80_000 - text.length - 1) {
                                result.putString("error", "too_large")
                                return result
                            }
                            text.appendLine(block.text)
                        }
                    }
                }
                if (text.isBlank()) result.putString("error", "no_text")
                else result.putString("text", text.toString())
            }
        } catch (_: SecurityException) {
            result.putString("error", "protected")
        } catch (_: Exception) {
            result.putString("error", "unreadable")
        }
        return result
    }
}
