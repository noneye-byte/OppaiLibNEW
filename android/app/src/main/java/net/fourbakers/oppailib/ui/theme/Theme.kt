package net.fourbakers.oppailib.ui.theme

import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.ColorScheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.compositeOver
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import net.fourbakers.oppailib.R

/**
 * Brown and tan, the web's palette (web/src/theme.ts) in Material's names. The dark scheme
 * is a brown page under a tan dock and the light one flips the pair: a tan page, a brown
 * dock. The two are the same two colours, so whichever is the page, the other is what to
 * press.
 *
 * The app used to follow the wallpaper by default (Material You), which on most phones
 * meant a lilac or green app beside a brown website. Material You is still there, as an
 * opt-in in Settings, the way it is on the web.
 */
private val Brown = darkColorScheme(
    primary = Color(0xFFE7CEB4),
    onPrimary = Color(0xFF3D1F17),
    primaryContainer = Color(0xFF713C2D),
    onPrimaryContainer = Color(0xFFF8ECDF),
    inversePrimary = Color(0xFF653025),
    secondary = Color(0xFFDDBF9F),
    onSecondary = Color(0xFF3D1F17),
    secondaryContainer = Color(0xFF5C3024),
    onSecondaryContainer = Color(0xFFF8ECDF),
    tertiary = Color(0xFFFF9DAE),
    onTertiary = Color(0xFF5C1126),
    tertiaryContainer = Color(0xFF6B2B36),
    onTertiaryContainer = Color(0xFFFFD9DF),
    background = Color(0xFF3D1F17),
    onBackground = Color(0xFFF8ECDF),
    surface = Color(0xFF3D1F17),
    onSurface = Color(0xFFF8ECDF),
    surfaceVariant = Color(0xFF573023),
    onSurfaceVariant = Color(0xFFE3CBB8),
    // Elevation lightens toward the text colour, so a raised sheet is lighter brown and
    // never a tinted one.
    surfaceTint = Color(0xFFF8ECDF),
    inverseSurface = Color(0xFFE7CEB4),
    inverseOnSurface = Color(0xFF3D1F17),
    error = Color(0xFFFFB4AB),
    onError = Color(0xFF690005),
    outline = Color(0xFF9A7463),
    outlineVariant = Color(0xFF6A4032),
    scrim = Color(0xFF1C0C08),
    surfaceBright = Color(0xFF653A2C),
    surfaceDim = Color(0xFF2C140E),
    surfaceContainerLowest = Color(0xFF2C140E),
    surfaceContainerLow = Color(0xFF351A12),
    surfaceContainer = Color(0xFF4A281E),
    surfaceContainerHigh = Color(0xFF573023),
    surfaceContainerHighest = Color(0xFF653A2C),
)

private val Tan = lightColorScheme(
    primary = Color(0xFF653025),
    onPrimary = Color(0xFFF8ECDF),
    primaryContainer = Color(0xFFD3A987),
    onPrimaryContainer = Color(0xFF3D1F17),
    inversePrimary = Color(0xFFE7CEB4),
    secondary = Color(0xFF7A4B3A),
    onSecondary = Color(0xFFF8ECDF),
    secondaryContainer = Color(0xFFD9BA99),
    onSecondaryContainer = Color(0xFF3D1F17),
    tertiary = Color(0xFF9A0F34),
    onTertiary = Color(0xFFF8ECDF),
    tertiaryContainer = Color(0xFFF2C3C3),
    onTertiaryContainer = Color(0xFF3F0016),
    background = Color(0xFFE7CEB4),
    onBackground = Color(0xFF3D1F17),
    surface = Color(0xFFE7CEB4),
    onSurface = Color(0xFF3D1F17),
    surfaceVariant = Color(0xFFF1E0CD),
    onSurfaceVariant = Color(0xFF5A3024),
    surfaceTint = Color(0xFF3D1F17),
    inverseSurface = Color(0xFF653025),
    inverseOnSurface = Color(0xFFF8ECDF),
    error = Color(0xFF951010),
    onError = Color(0xFFFFFFFF),
    outline = Color(0xFF8C5A46),
    outlineVariant = Color(0xFFB8906F),
    scrim = Color(0xFF3D1F17),
    surfaceBright = Color(0xFFFBF4EB),
    surfaceDim = Color(0xFFD3B391),
    surfaceContainerLowest = Color(0xFFFBF4EB),
    surfaceContainerLow = Color(0xFFECD8C2),
    surfaceContainer = Color(0xFFF1E0CD),
    surfaceContainerHigh = Color(0xFFF4E5D4),
    surfaceContainerHighest = Color(0xFFF8ECDF),
)

/**
 * The app's own names for what Material's scheme has no role for: the dock and what
 * stands on it, the lit state, the favourite's pink, and the status colours. Derived from the scheme, so they follow Material You when it is on.
 */
@Immutable
data class Ink(
    /** Where you are: the accent at 15% over the ink. */
    val selected: Color,
    /** A pressed or strongly lit state: the accent at 24%. */
    val selectedStrong: Color,
    /** The accent's lighter step, for text and icons on [selected]. */
    val primaryBright: Color,
    /** The sidebar's ink, a step off the page: bars, rails and sheets. */
    val nav: Color,
    val fav: Color,
    val success: Color,
    val warning: Color,
    /** The top bar over content that scrolls under it. */
    val glass: Color,
    val dark: Boolean,
    /** The bar at the foot of every screen, and its text and icons. */
    val dock: Color,
    val onDock: Color,
    /** Where you are, on the dock. */
    val dockPill: Color,
    val onDockPill: Color,
    /** A field set into the dock: the search box, the message box, the prompt. */
    val dockField: Color,
    val onDockField: Color,
    /** A quieter button on the dock, beside the field. */
    val dockButton: Color,
)

private fun inkFor(c: ColorScheme, dark: Boolean) = Ink(
    selected = c.primary.copy(alpha = 0.15f).compositeOver(c.background),
    selectedStrong = c.primary.copy(alpha = 0.24f).compositeOver(c.background),
    primaryBright = if (dark) c.onPrimaryContainer else c.primary,
    nav = c.surfaceContainerLow,
    fav = if (dark) Color(0xFFFF9DAE) else Color(0xFF9A0F34),
    success = if (dark) Color(0xFF8FDDB4) else Color(0xFF14573A),
    warning = if (dark) Color(0xFFF2C266) else Color(0xFF6E4300),
    glass = c.background.copy(alpha = 0.86f),
    dark = dark,
    dock = c.primary,
    onDock = c.onPrimary,
    dockPill = c.primaryContainer,
    onDockPill = c.onPrimaryContainer,
    // The field is the lightest thing on the dock in either scheme, so what you type is
    // dark on light both ways.
    dockField = if (dark) lerp(c.primary, Color.White, 0.55f) else c.surfaceContainerHighest,
    onDockField = if (dark) c.onPrimary else c.onSurface,
    dockButton = c.onPrimary.copy(alpha = 0.13f).compositeOver(c.primary),
)

val LocalInk = staticCompositionLocalOf { inkFor(Brown, true) }

/**
 * Device-level appearance, read by the theme and written by Settings. Kept as state so a
 * change in Settings redraws the app without a restart; seeded from the stored prefs
 * once at start-up by MainActivity.
 */
object Appearance {
    /** Follow the wallpaper's colours (Android 12+) instead of brown and tan. */
    var materialYou by mutableStateOf(false)
    /** Safe view: explicit tiles veiled and Libby off screen. See SafeView.kt. */
    var safe by mutableStateOf(false)
}

private val DockShapes = Shapes(
    extraSmall = RoundedCornerShape(6.dp),
    small = RoundedCornerShape(8.dp),
    medium = RoundedCornerShape(12.dp),
    large = RoundedCornerShape(16.dp),
    extraLarge = RoundedCornerShape(22.dp),
)

/** Hanken Grotesk, the web's face, cut from the same files (see web/public/fonts). */
private val Hanken = FontFamily(
    Font(R.font.hanken_grotesk_regular, FontWeight.Normal),
    Font(R.font.hanken_grotesk_medium, FontWeight.Medium),
    Font(R.font.hanken_grotesk_semibold, FontWeight.SemiBold),
    Font(R.font.hanken_grotesk_bold, FontWeight.Bold),
)

/**
 * Material's type scale in the web's face, with its smallest sizes brought up: the scale's
 * 11sp labels were most of the words in this app, and the hardest to read of them.
 */
private val DockType = Typography().let { t ->
    fun TextStyle.set(size: Float, weight: FontWeight = FontWeight.Normal, tight: Boolean = false) =
        copy(fontFamily = Hanken, fontSize = size.sp, lineHeight = (size * 1.4f).sp, fontWeight = weight, letterSpacing = if (tight) (-0.015).em else 0.em)
    t.copy(
        displayLarge = t.displayLarge.copy(fontFamily = Hanken),
        displayMedium = t.displayMedium.copy(fontFamily = Hanken),
        displaySmall = t.displaySmall.set(36f, FontWeight.SemiBold, tight = true),
        headlineLarge = t.headlineLarge.set(32f, FontWeight.SemiBold, tight = true),
        headlineMedium = t.headlineMedium.set(28f, FontWeight.SemiBold, tight = true),
        headlineSmall = t.headlineSmall.set(24f, FontWeight.SemiBold, tight = true),
        titleLarge = t.titleLarge.set(22f, FontWeight.SemiBold, tight = true),
        titleMedium = t.titleMedium.set(17f, FontWeight.SemiBold),
        titleSmall = t.titleSmall.set(15.5f, FontWeight.SemiBold),
        bodyLarge = t.bodyLarge.set(16.5f),
        bodyMedium = t.bodyMedium.set(15f),
        bodySmall = t.bodySmall.set(13.5f),
        labelLarge = t.labelLarge.set(15f, FontWeight.SemiBold),
        labelMedium = t.labelMedium.set(13.5f, FontWeight.Medium),
        labelSmall = t.labelSmall.set(12.5f, FontWeight.Medium),
    )
}

@Composable
fun OppaiTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    val context = LocalContext.current
    val colors = when {
        Appearance.materialYou && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S ->
            if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
        darkTheme -> Brown
        else -> Tan
    }
    CompositionLocalProvider(LocalInk provides inkFor(colors, darkTheme)) {
        MaterialTheme(colorScheme = colors, shapes = DockShapes, typography = DockType, content = content)
    }
}
