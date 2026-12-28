package ai.antigem.ui.settings.appearance

import ai.antigem.ui.settings.*
import ai.antigem.ui.settings.SettingsSection.*
import ai.antigem.ui.settings.home.SettingsHomeIcons
import ai.antigem.ui.settings.home.homeAccents
import androidx.compose.runtime.Composable

@Composable
internal fun AppearancePage(open: (SettingsSection) -> Unit) {
    val (_, green, amber, _, violet) = homeAccents()
    with(SettingsHomeIcons) {
        SettingsRowList(listOf(
            listOf(
                SettingsRowItem(TextSize, green, TEXT_SIZE.title) { open(TEXT_SIZE) },
                SettingsRowItem(Font, violet, CUSTOM_FONTS.title) { open(CUSTOM_FONTS) },
                SettingsRowItem(Wallpaper, amber, CHAT_WALLPAPER.title) { open(CHAT_WALLPAPER) }
            )
        ))
    }
}

