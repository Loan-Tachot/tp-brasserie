package fr.fulbert.brewmaster

import android.net.Uri
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import com.google.androidbrowserhelper.trusted.TwaLauncher

class MainActivity : AppCompatActivity() {

    companion object {
        // Remplacer par l’URL HTTPS publique de BrewMaster avant l’installation.
        private const val BREWMASTER_URL = "https://REMPLACER-PAR-URL-PUBLIQUE/"
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        TwaLauncher(this)
            .launch(Uri.parse(BREWMASTER_URL))
    }
}
