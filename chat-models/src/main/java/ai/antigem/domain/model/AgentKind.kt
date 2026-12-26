package ai.antigem.domain.model

/** Which coding agent owns a conversation. Fixed when the conversation is created. */
enum class AgentKind {
    AGY,
    CLAUDE,
    OPENCODE,
    CODEX,
    /** DeepSeek Harness (npm @deepseek-ai/dsh), run by the bridge: any provider, custom ones included (data/agent/dsh). */
    DSH,
    /** On-device models run by the app itself (LiteRT-LM): plain chat, no tools (data/agent/local). Last in every list. */
    LOCAL
}

/**
 * The agents Sarvam Code ships with: OpenCode drives the workspace and LOCAL is the on-device fallback.
 * The other AgentKind values stay in the enum so old chats and preferences keep loading, but they are
 * not offered anywhere in the UI.
 */
val ShippedAgentKinds: List<AgentKind> = listOf(AgentKind.OPENCODE, AgentKind.LOCAL)

/** True when this agent is offered by Sarvam Code. */
fun AgentKind.isShipped(): Boolean = this in ShippedAgentKinds
