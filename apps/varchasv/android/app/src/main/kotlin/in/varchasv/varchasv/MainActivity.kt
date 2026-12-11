package `in`.varchasv.varchasv

import android.content.Intent
import android.os.Bundle
import android.view.WindowManager
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.EventChannel

class MainActivity : FlutterActivity() {
    private val pdfShare by lazy { SharedPdfIntake(this) }
    private var events: EventChannel? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)
        super.onCreate(savedInstanceState)
        if (savedInstanceState == null) pdfShare.accept(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        pdfShare.accept(intent)
    }

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        events = EventChannel(flutterEngine.dartExecutor.binaryMessenger, "varchasv/shared_pdf")
        events?.setStreamHandler(pdfShare)
    }

    override fun cleanUpFlutterEngine(flutterEngine: FlutterEngine) {
        events?.setStreamHandler(null)
        events = null
        super.cleanUpFlutterEngine(flutterEngine)
    }

    override fun onDestroy() {
        pdfShare.close()
        super.onDestroy()
    }
}
