package ai.antigem.ui.onboarding

import ai.antigem.i18n.L
import ai.antigem.ui.components.AppIconImage
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.outlined.ChatBubbleOutline
import androidx.compose.material.icons.outlined.Code
import androidx.compose.material.icons.outlined.Language
import androidx.compose.material.icons.outlined.Terminal
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/**
 * The welcome page's header card: logo, title and the loop "ask → code → run → preview" as icons.
 * Deliberately static (no looping or delayed entrance animation), so the first page is readable at once.
 */
@Composable
internal fun WelcomeHero() {
    val colors = MaterialTheme.colorScheme
    Column(
        Modifier.fillMaxWidth()
            .clip(RoundedCornerShape(28.dp))
            .background(Brush.linearGradient(listOf(colors.primaryContainer, colors.tertiaryContainer)))
            .padding(horizontal = 20.dp, vertical = 24.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        AppIconImage(contentDescription = null, modifier = Modifier.size(80.dp).clip(RoundedCornerShape(24.dp)))
        Spacer(Modifier.height(14.dp))
        Text(
            L.onboarding.steps.welcomeTitle,
            fontSize = 28.sp,
            lineHeight = 34.sp,
            fontWeight = FontWeight.Bold,
            textAlign = TextAlign.Center,
            color = colors.onPrimaryContainer,
            modifier = Modifier.semantics { heading() }
        )
        Spacer(Modifier.height(6.dp))
        Text(
            L.onboarding.steps.welcomeSubtitle,
            fontSize = 15.sp,
            lineHeight = 21.sp,
            textAlign = TextAlign.Center,
            color = colors.onPrimaryContainer
        )
        Spacer(Modifier.height(16.dp))
        // decoration only: TalkBack skips it
        Row(
            Modifier.clearAndSetSemantics { },
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            val steps = listOf(Icons.Outlined.ChatBubbleOutline, Icons.Outlined.Code, Icons.Outlined.Terminal, Icons.Outlined.Language)
            steps.forEachIndexed { index, icon ->
                if (index > 0) Icon(Icons.AutoMirrored.Filled.ArrowForward, null, Modifier.size(14.dp), tint = colors.onPrimaryContainer)
                Icon(icon, null, Modifier.size(24.dp), tint = colors.onPrimaryContainer)
            }
        }
    }
}
