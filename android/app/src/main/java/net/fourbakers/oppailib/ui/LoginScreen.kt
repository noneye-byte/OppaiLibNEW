package net.fourbakers.oppailib.ui

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Fingerprint
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.launch
import net.fourbakers.oppailib.R
import net.fourbakers.oppailib.data.LibbyVoice
import net.fourbakers.oppailib.data.LoginRequest
import net.fourbakers.oppailib.data.Repository
import net.fourbakers.oppailib.ui.theme.LocalInk

/**
 * Sign-in. Beyond username/password, this device can **save the login behind a
 * fingerprint**: tick "Save login & use fingerprint" and the credentials are kept in
 * the app's AES-256 encrypted store and the biometric lock is armed, so next time a
 * fingerprint alone signs you in (the prompt unlocks the saved credentials and
 * re-authenticates). Works even after the session is cleared or expires.
 *
 * [biometric] is the activity's shared BiometricPrompt runner.
 */
@Composable
fun LoginScreen(
    repo: Repository,
    onAuthed: () -> Unit,
    onMascot: (message: String, emotion: String) -> Unit,
    biometric: (onSuccess: () -> Unit, onError: (String) -> Unit) -> Unit,
) {
    var server by remember { mutableStateOf(repo.prefs.serverUrl ?: "http://10.0.2.2:8080") }
    var username by remember { mutableStateOf(repo.prefs.reauthUsername ?: "admin") }
    var password by remember { mutableStateOf("") }
    var remember_ by remember { mutableStateOf(repo.prefs.hasReauthCredential) }
    var error by remember { mutableStateOf<String?>(null) }
    var busy by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()
    val hasSaved = repo.prefs.hasReauthCredential

    // Signs in with the given credentials. When "save login" is on, the credentials
    // are stored for fingerprint sign-in and the biometric lock is armed; turning it
    // off disarms the lock so the saved login is no longer used.
    fun doLogin(user: String, pass: String, save: Boolean) {
        error = null
        busy = true
        repo.setServer(server)
        scope.launch {
            try {
                val res = repo.api.login(LoginRequest(user, pass))
                repo.saveSession(res.token)
                if (save) {
                    repo.saveReauthCredential(user, pass)
                    repo.prefs.biometricLock = true
                } else {
                    repo.prefs.biometricLock = false
                }
                LibbyVoice.react(LibbyVoice.Event.LOGIN).let {
                    onMascot("${it.message.trimEnd('.')}, ${res.user.username}.", it.emotion)
                }
                onAuthed()
            } catch (e: Exception) {
                val message = e.message ?: "Login failed"
                error = message
                if (message.contains("401")) {
                    LibbyVoice.react(LibbyVoice.Event.LOGIN_FAIL).let { onMascot(it.message, it.emotion) }
                } else {
                    onMascot(message, "surprised")
                }
            } finally {
                busy = false
            }
        }
    }

    // Prompts for a fingerprint, then re-authenticates with the saved credentials.
    fun fingerprintSignIn() {
        if (!repo.prefs.hasReauthCredential) return
        repo.setServer(server)
        biometric(
            {
                busy = true
                scope.launch {
                    if (repo.reauthenticate()) {
                        LibbyVoice.react(LibbyVoice.Event.LOGIN).let { onMascot(it.message, it.emotion) }
                        onAuthed()
                    } else {
                        error = "Couldn't sign in with the saved login. Enter your password."
                    }
                    busy = false
                }
            },
            { msg -> if (msg.isNotBlank()) error = msg },
        )
    }

    val ink = LocalInk.current
    Column(
        modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).safeDrawingPadding()
            .verticalScroll(rememberScrollState()).padding(horizontal = 20.dp, vertical = 24.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Column(Modifier.widthIn(max = 460.dp).fillMaxWidth()) {
            // The mark takes its colour from the theme rather than carrying its own, so it
            // reads in light and dark alike and follows the wallpaper on Material You.
            Image(
                painter = painterResource(R.drawable.ic_logo),
                contentDescription = null,
                colorFilter = ColorFilter.tint(MaterialTheme.colorScheme.primary),
                modifier = Modifier.size(72.dp),
            )
            Text("OppaiLib", style = MaterialTheme.typography.displaySmall, modifier = Modifier.padding(top = 10.dp))
            Text(
                "Sign in to your server",
                style = MaterialTheme.typography.bodyLarge,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(bottom = 20.dp),
            )
            // The dock, before there is anywhere for it to go.
            Surface(shape = RoundedCornerShape(20.dp), color = ink.dock, contentColor = ink.onDock, shadowElevation = 12.dp) {
                Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    LoginField("Server address", server, KeyboardType.Uri) { server = it }
                    LoginField("Username", username, KeyboardType.Text) { username = it }
                    LoginField("Password", password, KeyboardType.Password, onGo = { doLogin(username.trim(), password, remember_) }) { password = it }
                    Row(
                        Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).clickable { remember_ = !remember_ },
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Checkbox(
                            checked = remember_, onCheckedChange = { remember_ = it },
                            colors = CheckboxDefaults.colors(checkedColor = ink.onDock, uncheckedColor = ink.onDock, checkmarkColor = ink.dock),
                        )
                        Text("Save login and use fingerprint", style = MaterialTheme.typography.bodyMedium)
                    }
                    error?.let { Text(it, style = MaterialTheme.typography.labelLarge, modifier = Modifier.padding(horizontal = 4.dp, vertical = 4.dp)) }
                    DockGo(if (busy) "Signing in…" else "Sign in", { doLogin(username.trim(), password, remember_) }, Modifier.fillMaxWidth(), enabled = !busy)
                    // Only offered once a login has been saved on this device.
                    if (hasSaved) DockGo(
                        "Sign in with fingerprint", { fingerprintSignIn() }, Modifier.fillMaxWidth().padding(top = 4.dp),
                        icon = Icons.Filled.Fingerprint, enabled = !busy, strong = false,
                    )
                }
            }
        }
    }
}

@Composable
private fun LoginField(label: String, value: String, type: KeyboardType, onGo: (() -> Unit)? = null, onChange: (String) -> Unit) {
    Text(label, style = MaterialTheme.typography.labelLarge, modifier = Modifier.padding(start = 4.dp, top = 4.dp))
    DockFieldBox(Modifier.fillMaxWidth().padding(bottom = 6.dp), empty = false, placeholder = "") { interaction ->
        BasicTextField(
            value = value, onValueChange = onChange, singleLine = true,
            textStyle = MaterialTheme.typography.bodyLarge.copy(color = LocalInk.current.onDockField),
            cursorBrush = SolidColor(LocalInk.current.onDockField),
            interactionSource = interaction,
            visualTransformation = if (type == KeyboardType.Password) PasswordVisualTransformation() else VisualTransformation.None,
            keyboardOptions = KeyboardOptions(keyboardType = type, imeAction = if (onGo != null) ImeAction.Go else ImeAction.Next),
            keyboardActions = KeyboardActions(onGo = { onGo?.invoke() }),
            modifier = Modifier.fillMaxWidth().semantics { contentDescription = label },
        )
    }
}
