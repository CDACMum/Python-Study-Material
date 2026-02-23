// ⚙️⚙️⚙️ PYTHON OPERATORS - ULTIMATE COMPREHENSIVE GUIDE ⚙️⚙️⚙️
// The most detailed, beginner-friendly guide to ALL Python operators!
// Featuring: Maya's Game Studio, 7 Operator Types, SVG Diagrams, 20 Exercises!

var operators = {
    title: "Python Operators - Complete Mastery",
    description: "Master All Python Operators with Maya's Game Studio!",
    breadcrumb: ["Core Python", "Operators"],

    sections: [

        // ─────────────────────────────────────────────────────────────
        //  SECTION 1 – STORY INTRODUCTION
        // ─────────────────────────────────────────────────────────────
        {
            id: "operators-story-intro",
            title: "🎮 Maya's Game Studio – Introduction",
            content: `
                <h3>🎮 Welcome to Maya's Game Studio!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎮</div>
                        <h4 class="beginner-tip-title">Meet Maya – Your Operator Learning Guide!</h4>
                    </div>
                    <p style="font-size: 18px; line-height: 1.9; color: var(--text-primary);">
                        Maya is an 18-year-old indie game developer building her first RPG in Python.
                        Every single feature in her game — from calculating damage to tracking scores,
                        from checking inventory to updating player stats — uses <strong>operators</strong>.
                    </p>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 10px;">
                        <strong>Operators are the symbols that tell Python what to DO with your data!</strong>
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 10px;">
                        <li>⚔️ <strong>Arithmetic</strong>: <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>//</code> <code>%</code> <code>**</code> — do math</li>
                        <li>📝 <strong>Assignment</strong>: <code>=</code> <code>+=</code> <code>-=</code> <code>*=</code> — store & update values</li>
                        <li>🔍 <strong>Comparison</strong>: <code>==</code> <code>!=</code> <code>&gt;</code> <code>&lt;</code> — compare values</li>
                        <li>🧠 <strong>Logical</strong>: <code>and</code> <code>or</code> <code>not</code> — combine conditions</li>
                        <li>🎯 <strong>Membership</strong>: <code>in</code> <code>not in</code> — check if item exists</li>
                        <li>🔬 <strong>Identity</strong>: <code>is</code> <code>is not</code> — check if same object</li>
                        <li>⚡ <strong>Bitwise</strong>: <code>&amp;</code> <code>|</code> <code>^</code> <code>~</code> <code>&lt;&lt;</code> <code>&gt;&gt;</code> — binary operations</li>
                    </ul>
                </div>

                <div class="visual-container">
                    <h4>🎮 Maya's Game Studio – Operator Overview</h4>
                    <svg viewBox="0 0 900 520" style="max-width:100%;height:auto;">
                        <rect width="900" height="520" fill="#0f172a"/>
                        <text x="450" y="38" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Maya's RPG Engine – Powered by Operators!
                        </text>

                        <!-- Game Screen -->
                        <rect x="50" y="60" width="800" height="430" fill="#1a1a2e" stroke="#10b981" stroke-width="3" rx="10"/>

                        <!-- Arithmetic -->
                        <rect x="70" y="80" width="360" height="80" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="90" y="108" fill="#10b981" font-size="14" font-weight="bold">⚔️ ARITHMETIC OPERATORS</text>
                        <text x="90" y="130" fill="#e2e8f0" font-size="13" font-family="monospace">damage = base * 2 + bonus - armor</text>
                        <text x="90" y="148" fill="#94a3b8" font-size="12">+  -  *  /  //  %  **</text>

                        <!-- Assignment -->
                        <rect x="470" y="80" width="360" height="80" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="490" y="108" fill="#3b82f6" font-size="14" font-weight="bold">📝 ASSIGNMENT OPERATORS</text>
                        <text x="490" y="130" fill="#e2e8f0" font-size="13" font-family="monospace">health -= damage</text>
                        <text x="490" y="148" fill="#94a3b8" font-size="12">=  +=  -=  *=  /=  //=  %=  **=</text>

                        <!-- Comparison -->
                        <rect x="70" y="178" width="360" height="80" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="90" y="206" fill="#f59e0b" font-size="14" font-weight="bold">🔍 COMPARISON OPERATORS</text>
                        <text x="90" y="228" fill="#e2e8f0" font-size="13" font-family="monospace">if health &gt; 0 and level &gt;= 5:</text>
                        <text x="90" y="246" fill="#94a3b8" font-size="12">==  !=  &gt;  &lt;  &gt;=  &lt;=</text>

                        <!-- Logical -->
                        <rect x="470" y="178" width="360" height="80" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="490" y="206" fill="#ec4899" font-size="14" font-weight="bold">🧠 LOGICAL OPERATORS</text>
                        <text x="490" y="228" fill="#e2e8f0" font-size="13" font-family="monospace">can_fight = alive and has_weapon</text>
                        <text x="490" y="246" fill="#94a3b8" font-size="12">and  or  not</text>

                        <!-- Membership -->
                        <rect x="70" y="276" width="360" height="80" fill="#0f172a" stroke="#8b5cf6" stroke-width="2" rx="8"/>
                        <text x="90" y="304" fill="#8b5cf6" font-size="14" font-weight="bold">🎯 MEMBERSHIP OPERATORS</text>
                        <text x="90" y="326" fill="#e2e8f0" font-size="13" font-family="monospace">if "sword" in inventory:</text>
                        <text x="90" y="344" fill="#94a3b8" font-size="12">in  not in</text>

                        <!-- Identity -->
                        <rect x="470" y="276" width="360" height="80" fill="#0f172a" stroke="#06b6d4" stroke-width="2" rx="8"/>
                        <text x="490" y="304" fill="#06b6d4" font-size="14" font-weight="bold">🔬 IDENTITY OPERATORS</text>
                        <text x="490" y="326" fill="#e2e8f0" font-size="13" font-family="monospace">if result is None:</text>
                        <text x="490" y="344" fill="#94a3b8" font-size="12">is  is not</text>

                        <!-- Bitwise -->
                        <rect x="70" y="374" width="760" height="80" fill="#0f172a" stroke="#f97316" stroke-width="2" rx="8"/>
                        <text x="90" y="402" fill="#f97316" font-size="14" font-weight="bold">⚡ BITWISE OPERATORS  (Advanced)</text>
                        <text x="90" y="424" fill="#e2e8f0" font-size="13" font-family="monospace">flags = FIRE | ICE | POISON   # combine ability flags</text>
                        <text x="90" y="442" fill="#94a3b8" font-size="12">&amp;  |  ^  ~  &lt;&lt;  &gt;&gt;</text>

                        <text x="450" y="490" text-anchor="middle" fill="#f59e0b" font-size="14" font-style="italic">
                            Every game mechanic above uses operators! Let's learn them all! 🚀
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">What You'll Master</h4>
                        <ul style="font-size: 15px; line-height: 1.8; margin-left: 20px; margin-top: 8px;">
                            <li>✅ All 7 types of Python operators</li>
                            <li>✅ Operator precedence — which one runs first?</li>
                            <li>✅ Shorthand assignment tricks (<code>+=</code>, <code>-=</code>, etc.)</li>
                            <li>✅ Membership testing with <code>in</code> / <code>not in</code></li>
                            <li>✅ Identity checking with <code>is</code> / <code>is not</code></li>
                            <li>✅ Bitwise operators for advanced use cases</li>
                            <li>✅ The walrus operator <code>:=</code> (Python 3.8+)</li>
                            <li>✅ 20 real game development exercises!</li>
                        </ul>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# MAYA'S GAME STUDIO – OPERATORS IN ACTION!
print("=" * 65)
print("🎮 MAYA'S RPG ENGINE – ALL OPERATORS PREVIEW")
print("=" * 65)
print()

# Starting stats
player_name = "Maya"
health      = 100
mana        = 50
level       = 5
experience  = 750
gold        = 1234
inventory   = ["sword", "shield", "potion"]
base_damage = 15

# ARITHMETIC – calculate damage
bonus   = level * 3          # *
armor   = 10
damage  = base_damage + bonus - armor  # + -
print(f"⚔️  Damage: {base_damage} + {bonus} - {armor} = {damage}")

# ASSIGNMENT – update health
health -= damage              # -= shorthand!
print(f"❤️  Health after hit: {health}")

# COMPARISON – is player alive?
is_alive = health > 0
print(f"💀 Is alive: {is_alive}")

# MEMBERSHIP – check inventory
has_sword = "sword" in inventory
print(f"🗡️  Has sword: {has_sword}")

# MODULO – level up check
exp_needed = 1000
progress   = experience % exp_needed  # remainder
print(f"⭐ EXP progress: {experience}/{exp_needed}")

# FLOOR DIVISION – gold to platinum
platinum = gold // 100        # whole number only
leftover = gold % 100         # remainder
print(f"💰 Gold {gold}: {platinum} platinum + {leftover} gold")

# POWER – critical hit
crit_multiplier = 2
crit_damage     = damage ** crit_multiplier  # 2 to the power!
print(f"💥 Critical hit: {damage}^2 = {crit_damage}")

print()
print("🎯 Operators power EVERY game mechanic!")`,
                explanation: `🎮 <strong>All Operators Previewed!</strong><br><br>

<strong>What You Saw:</strong><br>
• <code>*</code> <code>+</code> <code>-</code> — Arithmetic for damage calc<br>
• <code>-=</code> — Assignment shorthand to update health<br>
• <code>&gt;</code> — Comparison to check alive<br>
• <code>in</code> — Membership to check inventory<br>
• <code>%</code> — Modulo for progress/remainder<br>
• <code>//</code> — Floor division for whole numbers<br>
• <code>**</code> — Power for critical hits!<br><br>

<strong>Maya's Rule:</strong><br>
"Operators make data DO things!" 🎮`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 2 – ARITHMETIC OPERATORS
        // ─────────────────────────────────────────────────────────────
        {
            id: "arithmetic-operators",
            title: "⚔️ Arithmetic Operators – All 7 Explained",
            content: `
                <h3>⚔️ Arithmetic Operators – Doing Math in Python</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Arithmetic operators perform mathematical calculations on numbers.
                    Maya uses them constantly to calculate damage, scores, and game stats!
                </p>

                <div class="visual-container">
                    <h4>⚔️ All 7 Arithmetic Operators – Complete Visual</h4>
                    <svg viewBox="0 0 900 980" style="max-width:100%;height:auto;">
                        <rect width="900" height="980" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Arithmetic Operators – All 7 with Game Examples
                        </text>
                        <text x="450" y="60" text-anchor="middle" fill="#94a3b8" font-size="14">
                            base = 17  |  bonus = 5  |  level = 3  |  hp = 100
                        </text>

                        <!-- + Addition -->
                        <rect x="50" y="80" width="800" height="120" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="112" fill="#10b981" font-size="26" font-weight="bold">+</text>
                        <text x="120" y="112" fill="#10b981" font-size="22" font-weight="bold">Addition</text>
                        <rect x="80" y="125" width="740" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="100" y="151" fill="#10b981" font-size="14" font-family="monospace">
                            17 + 5 = 22  |  base + bonus = 22  |  "Fire" + " Sword" = "Fire Sword"
                        </text>
                        <text x="80" y="188" fill="#94a3b8" font-size="13">
                            ⚡ Adds numbers OR concatenates strings. Works on both!
                        </text>

                        <!-- - Subtraction -->
                        <rect x="50" y="220" width="800" height="120" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="80" y="252" fill="#ef4444" font-size="26" font-weight="bold">-</text>
                        <text x="120" y="252" fill="#ef4444" font-size="22" font-weight="bold">Subtraction</text>
                        <rect x="80" y="265" width="740" height="40" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="100" y="291" fill="#ef4444" font-size="14" font-family="monospace">
                            100 - 17 = 83  |  hp - damage = 83  |  -5 (unary negative)
                        </text>
                        <text x="80" y="328" fill="#94a3b8" font-size="13">
                            ⚡ Subtracts numbers. Also works as unary minus: -x flips the sign.
                        </text>

                        <!-- * Multiplication -->
                        <rect x="50" y="360" width="800" height="120" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="392" fill="#3b82f6" font-size="26" font-weight="bold">*</text>
                        <text x="120" y="392" fill="#3b82f6" font-size="22" font-weight="bold">Multiplication</text>
                        <rect x="80" y="405" width="740" height="40" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="100" y="431" fill="#3b82f6" font-size="14" font-family="monospace">
                            17 * 3 = 51  |  base * level = 51  |  "hp" * 3 = "hphphp"
                        </text>
                        <text x="80" y="468" fill="#94a3b8" font-size="13">
                            ⚡ Multiplies numbers OR repeats strings/lists!
                        </text>

                        <!-- / True Division -->
                        <rect x="50" y="500" width="800" height="120" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="532" fill="#f59e0b" font-size="26" font-weight="bold">/</text>
                        <text x="120" y="532" fill="#f59e0b" font-size="22" font-weight="bold">True Division</text>
                        <rect x="80" y="545" width="740" height="40" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="100" y="571" fill="#f59e0b" font-size="14" font-family="monospace">
                            17 / 5 = 3.4  |  7 / 2 = 3.5  |  10 / 2 = 5.0  (ALWAYS float!)
                        </text>
                        <text x="80" y="608" fill="#94a3b8" font-size="13">
                            ⚡ ALWAYS returns a float, even if result is whole: 10/2 = 5.0 not 5
                        </text>

                        <!-- // Floor Division -->
                        <rect x="50" y="640" width="800" height="120" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="80" y="672" fill="#ec4899" font-size="26" font-weight="bold">//</text>
                        <text x="130" y="672" fill="#ec4899" font-size="22" font-weight="bold">Floor Division</text>
                        <rect x="80" y="685" width="740" height="40" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="6"/>
                        <text x="100" y="711" fill="#ec4899" font-size="14" font-family="monospace">
                            17 // 5 = 3  |  7 // 2 = 3  |  gold // 100 = platinum coins
                        </text>
                        <text x="80" y="748" fill="#94a3b8" font-size="13">
                            ⚡ Divides then rounds DOWN. Always returns int (if both operands are int).
                        </text>

                        <!-- % Modulo -->
                        <rect x="50" y="780" width="800" height="120" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="80" y="812" fill="#8b5cf6" font-size="26" font-weight="bold">%</text>
                        <text x="120" y="812" fill="#8b5cf6" font-size="22" font-weight="bold">Modulo (Remainder)</text>
                        <rect x="80" y="825" width="740" height="40" fill="#0f172a" stroke="#8b5cf6" stroke-width="2" rx="6"/>
                        <text x="100" y="851" fill="#8b5cf6" font-size="14" font-family="monospace">
                            17 % 5 = 2  |  10 % 3 = 1  |  exp % 1000 = progress_to_next_level
                        </text>
                        <text x="80" y="888" fill="#94a3b8" font-size="13">
                            ⚡ Returns the REMAINDER after division. Essential for cycles, even/odd checks!
                        </text>

                        <!-- ** Exponentiation -->
                        <rect x="50" y="920" width="800" height="50" fill="#1e293b" stroke="#f97316" stroke-width="3" rx="10"/>
                        <text x="80" y="952" fill="#f97316" font-size="22" font-weight="bold">**  Exponentiation (Power)</text>
                        <text x="420" y="952" fill="#f97316" font-size="14" font-family="monospace">    2 ** 10 = 1024  |  damage ** 2 = critical</text>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>🔍 Division Deep Dive – / vs // vs %</h4>
                    <svg viewBox="0 0 900 380" style="max-width:100%;height:auto;">
                        <rect width="900" height="380" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            Understanding Division: 17 ÷ 5
                        </text>

                        <!-- / True division -->
                        <rect x="50" y="60" width="240" height="280" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="170" y="95" text-anchor="middle" fill="#f59e0b" font-size="18" font-weight="bold">17 / 5</text>
                        <text x="170" y="118" text-anchor="middle" fill="#94a3b8" font-size="12">True Division</text>
                        <rect x="75" y="130" width="190" height="50" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="170" y="162" text-anchor="middle" fill="#f59e0b" font-size="24" font-weight="bold">3.4</text>
                        <text x="170" y="210" text-anchor="middle" fill="#e2e8f0" font-size="13">Exact result</text>
                        <text x="170" y="232" text-anchor="middle" fill="#e2e8f0" font-size="13">Always float</text>
                        <text x="170" y="270" text-anchor="middle" fill="#10b981" font-size="12">Use for: exact</text>
                        <text x="170" y="290" text-anchor="middle" fill="#10b981" font-size="12">calculations</text>
                        <text x="170" y="318" text-anchor="middle" fill="#f59e0b" font-size="11">damage / players</text>

                        <!-- // Floor division -->
                        <rect x="330" y="60" width="240" height="280" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="12"/>
                        <text x="450" y="95" text-anchor="middle" fill="#ec4899" font-size="18" font-weight="bold">17 // 5</text>
                        <text x="450" y="118" text-anchor="middle" fill="#94a3b8" font-size="12">Floor Division</text>
                        <rect x="355" y="130" width="190" height="50" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="6"/>
                        <text x="450" y="162" text-anchor="middle" fill="#ec4899" font-size="24" font-weight="bold">3</text>
                        <text x="450" y="210" text-anchor="middle" fill="#e2e8f0" font-size="13">Rounds DOWN</text>
                        <text x="450" y="232" text-anchor="middle" fill="#e2e8f0" font-size="13">Always int</text>
                        <text x="450" y="270" text-anchor="middle" fill="#10b981" font-size="12">Use for: whole</text>
                        <text x="450" y="290" text-anchor="middle" fill="#10b981" font-size="12">number results</text>
                        <text x="450" y="318" text-anchor="middle" fill="#ec4899" font-size="11">gold // 100 = platinum</text>

                        <!-- % Modulo -->
                        <rect x="610" y="60" width="240" height="280" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="12"/>
                        <text x="730" y="95" text-anchor="middle" fill="#8b5cf6" font-size="18" font-weight="bold">17 % 5</text>
                        <text x="730" y="118" text-anchor="middle" fill="#94a3b8" font-size="12">Modulo</text>
                        <rect x="635" y="130" width="190" height="50" fill="#0f172a" stroke="#8b5cf6" stroke-width="2" rx="6"/>
                        <text x="730" y="162" text-anchor="middle" fill="#8b5cf6" font-size="24" font-weight="bold">2</text>
                        <text x="730" y="210" text-anchor="middle" fill="#e2e8f0" font-size="13">The remainder</text>
                        <text x="730" y="232" text-anchor="middle" fill="#e2e8f0" font-size="13">after division</text>
                        <text x="730" y="270" text-anchor="middle" fill="#10b981" font-size="12">Use for: cycles,</text>
                        <text x="730" y="290" text-anchor="middle" fill="#10b981" font-size="12">even/odd, wrap</text>
                        <text x="730" y="318" text-anchor="middle" fill="#8b5cf6" font-size="11">exp % 1000 = progress</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px; font-size: 20px;">
                        🎮 Maya's Real Game Uses for Each Operator
                    </h4>
                    <div class="step-item">
                        <div class="step-number">%</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Modulo – The Most Misunderstood Operator!</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# % gives you the REMAINDER after division
# Think: what's LEFT OVER?

# Even/Odd check
number = 7
is_even = number % 2 == 0   # 7 % 2 = 1, not 0 → False (odd)
is_odd  = number % 2 == 1   # True

# Level up: how much EXP until next level?
exp = 2750
level_size = 1000
current_progress = exp % level_size  # 750 (remainder)
level = exp // level_size             # 2 (current level)
print(f"Level {level}, {current_progress}/1000 to next level")

# Wrapping (e.g., turn order in a game with 4 players)
for turn in range(10):
    current_player = turn % 4   # cycles 0,1,2,3,0,1,2,3...
    print(f"Turn {turn}: Player {current_player}'s move")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">**</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Exponentiation – Powers!</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# ** raises left to the power of right
print(2 ** 3)    # 8  (2*2*2)
print(5 ** 2)    # 25 (5*5)
print(2 ** 10)   # 1024

# Maya's use: Scaling damage by level
base_damage = 10
level = 4
damage = base_damage * (2 ** (level // 4))  # doubles every 4 levels

# Square root (using ** 0.5)
import math
distance = (dx**2 + dy**2) ** 0.5  # Pythagorean theorem!

# Alternative: math.sqrt()
distance2 = math.sqrt(dx**2 + dy**2)</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common Arithmetic Mistakes!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# ❌ MISTAKE 1: Integer vs Float division
result = 7 / 2    # 3.5 (float!)
result = 7 // 2   # 3   (int!)  — know which you want!

# ❌ MISTAKE 2: Operator precedence surprise
damage = 2 + 3 * 4   # 14, NOT 20! (* runs before +)
damage = (2 + 3) * 4 # 20  — use parentheses to be explicit!

# ❌ MISTAKE 3: Mixing types carelessly
result = "Level " + 5    # TypeError! Can't add str + int
result = "Level " + str(5)  # "Level 5" ✅

# ❌ MISTAKE 4: Forgetting % is remainder
print(10 % 3)  # 1 (not 0.33!)</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# ARITHMETIC OPERATORS – MAYA'S DAMAGE CALCULATOR

print("=" * 65)
print("⚔️  ARITHMETIC OPERATORS – ALL 7 DEMONSTRATED")
print("=" * 65)
print()

a, b = 17, 5

print(f"a = {a}, b = {b}")
print()
print("ALL 7 ARITHMETIC OPERATORS:")
print("-" * 65)
print(f"  a + b   = {a} + {b}  = {a + b}     (Addition)")
print(f"  a - b   = {a} - {b}  = {a - b}     (Subtraction)")
print(f"  a * b   = {a} * {b}  = {a * b}     (Multiplication)")
print(f"  a / b   = {a} / {b}  = {a / b}   (True Division – float!)")
print(f"  a // b  = {a} // {b} = {a // b}      (Floor Division – int!)")
print(f"  a % b   = {a} % {b}  = {a % b}      (Modulo – remainder!)")
print(f"  a ** b  = {a} ** {b} = {a ** b}  (Power – {a} to the 5th!)")
print()

# MAYA'S GAME SCENARIOS
print("🎮 MAYA'S GAME CALCULATIONS:")
print("-" * 65)

# Damage
base_damage = 20
level = 5
bonus_damage = level * 3
armor = 8
final_damage = base_damage + bonus_damage - armor
print(f"  Damage: {base_damage} + ({level}*3) - {armor} = {final_damage}")

# Gold system
gold = 2347
platinum = gold // 100
remaining_gold = gold % 100
print(f"  {gold} gold = {platinum} platinum + {remaining_gold} gold")

# Experience and levelling
exp = 4750
level_size = 1000
player_level = exp // level_size
progress = exp % level_size
print(f"  {exp} EXP = Level {player_level}, {progress}/1000 to next level")

# Even/Odd turns
print()
print("  Turn order (4 players, 8 turns):")
for turn in range(8):
    player = turn % 4
    marker = " ← YOUR TURN" if player == 0 else ""
    print(f"    Turn {turn}: Player {player}{marker}")
print()

# String operations
weapon = "Fire"
weapon_type = "Sword"
full_name = weapon + " " + weapon_type
repeated = "=" * 20
print(f"  Weapon: {full_name}")
print(f"  {repeated}")`,
                explanation: `⚔️ <strong>Arithmetic Operators Mastered!</strong><br><br>

<strong>All 7 Operators:</strong><br>
• <code>+</code> Add / concatenate strings<br>
• <code>-</code> Subtract<br>
• <code>*</code> Multiply / repeat strings<br>
• <code>/</code> True division (always float!)<br>
• <code>//</code> Floor division (rounds down)<br>
• <code>%</code> Modulo (remainder!)<br>
• <code>**</code> Power (exponentiation)<br><br>

<strong>Maya's Tip:</strong><br>
"% is my favourite — it makes turn-based systems!" 🎮`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 3 – ASSIGNMENT OPERATORS
        // ─────────────────────────────────────────────────────────────
        {
            id: "assignment-operators",
            title: "📝 Assignment Operators – Store & Update",
            content: `
                <h3>📝 Assignment Operators – Storing and Updating Values</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Assignment operators store values into variables.
                    The shorthand versions (<code>+=</code>, <code>-=</code>, etc.) update a variable
                    in one clean step — Maya uses them to update player stats every game tick!
                </p>

                <div class="visual-container">
                    <h4>📝 All Assignment Operators – Visual Reference</h4>
                    <svg viewBox="0 0 900 860" style="max-width:100%;height:auto;">
                        <rect width="900" height="860" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Assignment Operators – Shorthand Guide
                        </text>
                        <text x="450" y="60" text-anchor="middle" fill="#94a3b8" font-size="14">
                            x = 10 (starting value for all examples)
                        </text>

                        <!-- Header row -->
                        <rect x="50" y="75" width="800" height="40" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="8"/>
                        <text x="130" y="101" text-anchor="middle" fill="#818cf8" font-size="14" font-weight="bold">Operator</text>
                        <text x="340" y="101" text-anchor="middle" fill="#818cf8" font-size="14" font-weight="bold">Long Form</text>
                        <text x="540" y="101" text-anchor="middle" fill="#818cf8" font-size="14" font-weight="bold">Short Form</text>
                        <text x="740" y="101" text-anchor="middle" fill="#818cf8" font-size="14" font-weight="bold">Result (x=10)</text>

                        <!-- = -->
                        <rect x="50" y="125" width="800" height="55" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="130" y="158" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">=</text>
                        <text x="340" y="158" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">x = 5</text>
                        <text x="540" y="158" text-anchor="middle" fill="#94a3b8" font-size="12">(basic assignment)</text>
                        <text x="740" y="158" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">x = 5</text>

                        <!-- += -->
                        <rect x="50" y="190" width="800" height="55" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="130" y="223" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">+=</text>
                        <text x="340" y="223" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">x = x + 3</text>
                        <text x="540" y="223" text-anchor="middle" fill="#3b82f6" font-size="13" font-family="monospace">x += 3</text>
                        <text x="740" y="223" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">x = 13</text>

                        <!-- -= -->
                        <rect x="50" y="255" width="800" height="55" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="130" y="288" text-anchor="middle" fill="#ef4444" font-size="20" font-weight="bold">-=</text>
                        <text x="340" y="288" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">x = x - 3</text>
                        <text x="540" y="288" text-anchor="middle" fill="#ef4444" font-size="13" font-family="monospace">x -= 3</text>
                        <text x="740" y="288" text-anchor="middle" fill="#ef4444" font-size="14" font-weight="bold">x = 7</text>

                        <!-- *= -->
                        <rect x="50" y="320" width="800" height="55" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="130" y="353" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">*=</text>
                        <text x="340" y="353" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">x = x * 3</text>
                        <text x="540" y="353" text-anchor="middle" fill="#f59e0b" font-size="13" font-family="monospace">x *= 3</text>
                        <text x="740" y="353" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">x = 30</text>

                        <!-- /= -->
                        <rect x="50" y="385" width="800" height="55" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="6"/>
                        <text x="130" y="418" text-anchor="middle" fill="#ec4899" font-size="20" font-weight="bold">/=</text>
                        <text x="340" y="418" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">x = x / 4</text>
                        <text x="540" y="418" text-anchor="middle" fill="#ec4899" font-size="13" font-family="monospace">x /= 4</text>
                        <text x="740" y="418" text-anchor="middle" fill="#ec4899" font-size="14" font-weight="bold">x = 2.5</text>

                        <!-- //= -->
                        <rect x="50" y="450" width="800" height="55" fill="#1e293b" stroke="#8b5cf6" stroke-width="2" rx="6"/>
                        <text x="130" y="483" text-anchor="middle" fill="#8b5cf6" font-size="20" font-weight="bold">//=</text>
                        <text x="340" y="483" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">x = x // 3</text>
                        <text x="540" y="483" text-anchor="middle" fill="#8b5cf6" font-size="13" font-family="monospace">x //= 3</text>
                        <text x="740" y="483" text-anchor="middle" fill="#8b5cf6" font-size="14" font-weight="bold">x = 3</text>

                        <!-- %= -->
                        <rect x="50" y="515" width="800" height="55" fill="#1e293b" stroke="#06b6d4" stroke-width="2" rx="6"/>
                        <text x="130" y="548" text-anchor="middle" fill="#06b6d4" font-size="20" font-weight="bold">%=</text>
                        <text x="340" y="548" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">x = x % 3</text>
                        <text x="540" y="548" text-anchor="middle" fill="#06b6d4" font-size="13" font-family="monospace">x %= 3</text>
                        <text x="740" y="548" text-anchor="middle" fill="#06b6d4" font-size="14" font-weight="bold">x = 1</text>

                        <!-- **= -->
                        <rect x="50" y="580" width="800" height="55" fill="#1e293b" stroke="#f97316" stroke-width="2" rx="6"/>
                        <text x="130" y="613" text-anchor="middle" fill="#f97316" font-size="20" font-weight="bold">**=</text>
                        <text x="340" y="613" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">x = x ** 2</text>
                        <text x="540" y="613" text-anchor="middle" fill="#f97316" font-size="13" font-family="monospace">x **= 2</text>
                        <text x="740" y="613" text-anchor="middle" fill="#f97316" font-size="14" font-weight="bold">x = 100</text>

                        <!-- WALRUS -->
                        <rect x="50" y="660" width="800" height="100" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="10"/>
                        <text x="450" y="690" text-anchor="middle" fill="#818cf8" font-size="20" font-weight="bold">
                            :=  Walrus Operator (Python 3.8+)
                        </text>
                        <text x="80" y="718" fill="#e2e8f0" font-size="14" font-family="monospace">
                            Assigns AND returns in one expression!
                        </text>
                        <text x="80" y="745" fill="#818cf8" font-size="14" font-family="monospace">
                            while (n := get_input()) != "quit":   # assign + check in one line!
                        </text>

                        <!-- Multiple assignment -->
                        <rect x="50" y="778" width="800" height="70" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="10"/>
                        <text x="450" y="806" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">
                            Python Bonus: Multiple Assignment!
                        </text>
                        <text x="80" y="834" fill="#e2e8f0" font-size="14" font-family="monospace">
                            x, y, z = 1, 2, 3   |   a = b = c = 0   |   x, y = y, x  (swap!)
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px; font-size: 20px;">
                        🎮 Maya's Game – Assignment Operators in Action
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Updating Stats Every Game Tick</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# The shorthand saves repeating the variable name!
health = 100
mana   = 80
gold   = 500
score  = 0

# Player gets hit
health -= 25      # Same as: health = health - 25

# Player uses spell
mana -= 10        # Costs 10 mana
mana += 2         # Regenerates 2 per second

# Player earns gold and score
gold  += 150      # Found treasure!
score += 100      # Killed enemy

# Level bonus multiplies gold
gold  *= 2        # Double gold at level bonus

print(f"Health: {health}, Mana: {mana}")
print(f"Gold: {gold}, Score: {score}")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Multiple Assignment & Swapping</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Assign multiple variables at once!
x, y, z = 10, 20, 30
print(x, y, z)    # 10 20 30

# Assign same value to multiple variables
health = mana = stamina = 100

# SWAP without temp variable! (Python magic)
player_pos = 5
enemy_pos  = 12
player_pos, enemy_pos = enemy_pos, player_pos
print(player_pos, enemy_pos)  # 12 5

# Unpack from list/tuple
coords = [45, 30]
x, y = coords
print(f"Position: ({x}, {y})")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">The Walrus Operator :=</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# := assigns AND returns value in one expression
# Useful for avoiding repeated calls

# Without walrus (old way)
data = get_player_data()
if data:
    process(data)

# With walrus (cleaner!)
if data := get_player_data():
    process(data)   # data already assigned!

# Great in while loops
import random
while (roll := random.randint(1, 6)) != 6:
    print(f"Rolled {roll}, need 6 to exit!")
print(f"Finally rolled {roll}!")</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# ASSIGNMENT OPERATORS – MAYA'S GAME STATS DEMO

print("=" * 65)
print("📝 ASSIGNMENT OPERATORS – ALL DEMONSTRATED")
print("=" * 65)
print()

x = 10
print(f"Starting value: x = {x}")
print()

# Show all shorthand operators
ops = [
    ("x += 3",  lambda v: v + 3,  "Add 3"),
    ("x -= 3",  lambda v: v - 3,  "Subtract 3"),
    ("x *= 2",  lambda v: v * 2,  "Multiply by 2"),
    ("x /= 4",  lambda v: v / 4,  "Divide by 4"),
    ("x //= 2", lambda v: v // 2, "Floor divide by 2"),
    ("x %= 3",  lambda v: v % 3,  "Modulo 3"),
    ("x **= 2", lambda v: v ** 2, "Squared"),
]

v = 10
for label, operation, desc in ops:
    v = operation(v)
    print(f"  {label:<12} → x = {v:<10} ({desc})")

print()
print("🎮 MAYA'S GAME SIMULATION:")
print("-" * 65)

health  = 100
mana    = 80
gold    = 500
score   = 0
level   = 1

print(f"  Starting: HP={health}, MP={mana}, Gold={gold}")
print()

# Round 1: Player gets hit
health -= 30
print(f"  Hit for 30! HP = {health}")

# Round 2: Cast spell, mana costs 15
mana -= 15
spell_damage = 45
score += spell_damage
print(f"  Cast spell! MP = {mana}, Score += {spell_damage}")

# Round 3: Found treasure
gold += 200
print(f"  Treasure! Gold = {gold}")

# Level up!
level += 1
gold *= level    # bonus gold on level up
health = min(health + 50, 100)   # heal but cap at 100
mana   = min(mana + 30, 80)
print(f"  Level Up! Level={level}, Gold={gold}, HP={health}")

print()
print("MULTIPLE ASSIGNMENT:")
a, b, c = 10, 20, 30
print(f"  a, b, c = 10, 20, 30  → {a}, {b}, {c}")

a, b = b, a  # swap!
print(f"  a, b = b, a (swap)   → a={a}, b={b}")

x = y = z = 0
print(f"  x = y = z = 0        → {x}, {y}, {z}")`,
                explanation: `📝 <strong>Assignment Operators Mastered!</strong><br><br>

<strong>All Shorthand Operators:</strong><br>
<code>+=</code> <code>-=</code> <code>*=</code> <code>/=</code> <code>//=</code> <code>%=</code> <code>**=</code><br><br>

<strong>Bonus Python Features:</strong><br>
• Multiple assignment: <code>x, y = 1, 2</code><br>
• Chain assignment: <code>a = b = c = 0</code><br>
• Swap values: <code>x, y = y, x</code><br>
• Walrus: <code>:=</code> assign + return!<br><br>

<strong>Maya's Tip:</strong><br>
"health -= damage is cleaner than health = health - damage!" 🎮`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 4 – MEMBERSHIP & IDENTITY OPERATORS
        // ─────────────────────────────────────────────────────────────
        {
            id: "membership-identity-operators",
            title: "🎯 Membership & Identity Operators",
            content: `
                <h3>🎯 Membership (in/not in) & Identity (is/is not) Operators</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    These four operators are Python's way of asking "does this exist?" and
                    "is this the exact same object?" — both essential for Maya's game logic!
                </p>

                <div class="visual-container">
                    <h4>🎯 Membership & Identity – Complete Visual</h4>
                    <svg viewBox="0 0 900 720" style="max-width:100%;height:auto;">
                        <rect width="900" height="720" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Membership &amp; Identity Operators
                        </text>

                        <!-- MEMBERSHIP Section -->
                        <rect x="50" y="60" width="800" height="300" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="12"/>
                        <text x="450" y="92" text-anchor="middle" fill="#8b5cf6" font-size="22" font-weight="bold">
                            🎯 MEMBERSHIP OPERATORS – Does it exist?
                        </text>
                        <text x="450" y="115" text-anchor="middle" fill="#94a3b8" font-size="14">
                            inventory = ["sword", "shield", "potion", "key"]
                        </text>

                        <!-- in -->
                        <rect x="80" y="130" width="360" height="200" fill="#0f172a" stroke="#8b5cf6" stroke-width="2" rx="8"/>
                        <text x="260" y="160" text-anchor="middle" fill="#8b5cf6" font-size="20" font-weight="bold">in</text>
                        <text x="260" y="183" text-anchor="middle" fill="#94a3b8" font-size="12">Is item IN the collection?</text>
                        <text x="100" y="210" fill="#10b981" font-size="13" font-family="monospace">"sword" in inventory → True  ✅</text>
                        <text x="100" y="232" fill="#ef4444" font-size="13" font-family="monospace">"bow"   in inventory → False ❌</text>
                        <text x="100" y="260" fill="#10b981" font-size="13" font-family="monospace">"ell"   in "hello"   → True  ✅</text>
                        <text x="100" y="282" fill="#10b981" font-size="13" font-family="monospace">3 in [1, 2, 3, 4]   → True  ✅</text>
                        <text x="100" y="304" fill="#10b981" font-size="13" font-family="monospace">"a" in {"a":1,"b":2} → True  ✅</text>
                        <text x="260" y="322" text-anchor="middle" fill="#f59e0b" font-size="11">Works on: lists, strings, dicts, sets, tuples</text>

                        <!-- not in -->
                        <rect x="460" y="130" width="360" height="200" fill="#0f172a" stroke="#8b5cf6" stroke-width="2" rx="8"/>
                        <text x="640" y="160" text-anchor="middle" fill="#8b5cf6" font-size="20" font-weight="bold">not in</text>
                        <text x="640" y="183" text-anchor="middle" fill="#94a3b8" font-size="12">Is item NOT IN the collection?</text>
                        <text x="480" y="210" fill="#ef4444" font-size="13" font-family="monospace">"sword" not in inventory → False</text>
                        <text x="480" y="232" fill="#10b981" font-size="13" font-family="monospace">"bow"   not in inventory → True ✅</text>
                        <text x="480" y="260" fill="#10b981" font-size="13" font-family="monospace">"xyz"   not in "hello"   → True ✅</text>
                        <text x="480" y="282" fill="#10b981" font-size="13" font-family="monospace">5 not in [1,2,3,4]  → True ✅</text>
                        <text x="480" y="304" fill="#94a3b8" font-size="12">Same as: not ("sword" in inventory)</text>
                        <text x="640" y="322" text-anchor="middle" fill="#f59e0b" font-size="11">Opposite of in — cleaner than not (x in y)</text>

                        <!-- IDENTITY Section -->
                        <rect x="50" y="380" width="800" height="310" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="12"/>
                        <text x="450" y="412" text-anchor="middle" fill="#06b6d4" font-size="22" font-weight="bold">
                            🔬 IDENTITY OPERATORS – Same OBJECT?
                        </text>
                        <text x="450" y="435" text-anchor="middle" fill="#94a3b8" font-size="14">
                            is checks memory address — are they the SAME object, not just equal values!
                        </text>

                        <!-- is -->
                        <rect x="80" y="450" width="360" height="220" fill="#0f172a" stroke="#06b6d4" stroke-width="2" rx="8"/>
                        <text x="260" y="480" text-anchor="middle" fill="#06b6d4" font-size="20" font-weight="bold">is</text>
                        <text x="260" y="503" text-anchor="middle" fill="#94a3b8" font-size="12">Same OBJECT in memory?</text>
                        <text x="100" y="530" fill="#10b981" font-size="13" font-family="monospace">x = None</text>
                        <text x="100" y="552" fill="#10b981" font-size="13" font-family="monospace">x is None      → True  ✅</text>
                        <text x="100" y="578" fill="#10b981" font-size="13" font-family="monospace">a = True</text>
                        <text x="100" y="600" fill="#10b981" font-size="13" font-family="monospace">a is True      → True  ✅</text>
                        <text x="100" y="626" fill="#94a3b8" font-size="12">(booleans/None are singletons)</text>
                        <text x="260" y="658" text-anchor="middle" fill="#f59e0b" font-size="11">Best use: x is None</text>

                        <!-- is not -->
                        <rect x="460" y="450" width="360" height="220" fill="#0f172a" stroke="#06b6d4" stroke-width="2" rx="8"/>
                        <text x="640" y="480" text-anchor="middle" fill="#06b6d4" font-size="20" font-weight="bold">is not</text>
                        <text x="640" y="503" text-anchor="middle" fill="#94a3b8" font-size="12">Different objects in memory?</text>
                        <text x="480" y="530" fill="#e2e8f0" font-size="13" font-family="monospace">a = [1, 2, 3]</text>
                        <text x="480" y="552" fill="#e2e8f0" font-size="13" font-family="monospace">b = [1, 2, 3]</text>
                        <text x="480" y="578" fill="#10b981" font-size="13" font-family="monospace">a == b   → True  (same value)</text>
                        <text x="480" y="600" fill="#f59e0b" font-size="13" font-family="monospace">a is b   → False (diff object!)</text>
                        <text x="480" y="626" fill="#10b981" font-size="13" font-family="monospace">a is not b → True  ✅</text>
                        <text x="640" y="658" text-anchor="middle" fill="#f59e0b" font-size="11">== for values, is for identity</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>is vs == — Critical Difference!</h4>
                        <pre style="background:#000;color:#f59e0b;padding:14px;border-radius:8px;font-size:14px;">
# == checks VALUE (are the values the same?)
# is  checks IDENTITY (are they the same object?)

a = [1, 2, 3]
b = [1, 2, 3]

print(a == b)    # True  — same VALUES
print(a is b)    # False — DIFFERENT objects in memory!

# When to use is:
# ✅ ALWAYS use is for None
if result is None:      # Correct!
    pass
if result == None:      # Works but PEP8 prefers is

# ✅ Use is for True/False ONLY when you need exact bool
# ✅ Use == for comparing everything else (numbers, strings, lists)</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# MEMBERSHIP & IDENTITY – MAYA'S INVENTORY SYSTEM

print("=" * 65)
print("🎯 MEMBERSHIP & IDENTITY OPERATORS")
print("=" * 65)
print()

inventory  = ["sword", "shield", "potion", "magic_key"]
forbidden  = ["cursed_blade", "dark_orb"]
player_name = "Maya"
last_result = None

# MEMBERSHIP: in
print("IN OPERATOR:")
print("-" * 65)
print(f"  inventory = {inventory}")
print()
items_to_check = ["sword", "bow", "potion", "arrow"]
for item in items_to_check:
    found = item in inventory
    icon = "✅" if found else "❌"
    print(f"  {icon} '{item}' in inventory → {found}")
print()

# not in
print("NOT IN OPERATOR:")
print("-" * 65)
for item in forbidden:
    safe = item not in inventory
    print(f"  '{item}' not in inventory → {safe}")
print()

# in with strings
print("IN WITH STRINGS:")
print("-" * 65)
msg = "Welcome to Maya's RPG!"
print(f"  'Maya' in msg    → {'Maya' in msg}")
print(f"  'RPG' in msg     → {'RPG' in msg}")
print(f"  'Python' in msg  → {'Python' in msg}")
print()

# IDENTITY: is / is not
print("IS OPERATOR:")
print("-" * 65)

# None check (BEST use of is)
print(f"  last_result is None   → {last_result is None}")
last_result = 42
print(f"  last_result is None   → {last_result is None}")
print(f"  last_result is not None → {last_result is not None}")
print()

# Showing difference between == and is
a = [1, 2, 3]
b = [1, 2, 3]
c = a           # c points to SAME object
print(f"  a = [1,2,3], b = [1,2,3], c = a")
print(f"  a == b  → {a == b}  (same values)")
print(f"  a is b  → {a is b} (different objects!)")
print(f"  a is c  → {a is c}  (SAME object!)")
print()

# Practical game use
print("MAYA'S GAME LOGIC:")
print("-" * 65)
if "magic_key" in inventory and "sword" in inventory:
    print("  ✅ Can enter the boss room!")
if "cursed_blade" not in inventory:
    print("  ✅ Player is not cursed!")`,
                explanation: `🎯 <strong>Membership & Identity Mastered!</strong><br><br>

<strong>Membership:</strong><br>
• <code>in</code> — is item in list/string/dict?<br>
• <code>not in</code> — is item NOT there?<br>
• Works on: lists, strings, dicts, sets, tuples<br><br>

<strong>Identity:</strong><br>
• <code>is</code> — same object in memory?<br>
• <code>is not</code> — different objects?<br>
• Best for: <code>x is None</code> checks!<br><br>

<strong>Maya's Rule:</strong><br>
"Use in to check inventory, is for None!" 🎯`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 5 – BITWISE OPERATORS
        // ─────────────────────────────────────────────────────────────
        {
            id: "bitwise-operators",
            title: "⚡ Bitwise Operators – Binary Power",
            content: `
                <h3>⚡ Bitwise Operators – Working with Binary</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Bitwise operators work on the individual binary bits of numbers.
                    Maya uses them for compact game flags and permissions systems!
                </p>

                <div class="visual-container">
                    <h4>⚡ All 6 Bitwise Operators – Visual Reference</h4>
                    <svg viewBox="0 0 900 860" style="max-width:100%;height:auto;">
                        <rect width="900" height="860" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Bitwise Operators – Binary Operations
                        </text>
                        <text x="450" y="58" text-anchor="middle" fill="#94a3b8" font-size="13">
                            a = 12 (binary: 1100)  |  b = 10 (binary: 1010)
                        </text>

                        <!-- Binary visualization -->
                        <rect x="50" y="75" width="800" height="100" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="103" text-anchor="middle" fill="#818cf8" font-size="18" font-weight="bold">
                            Understanding Binary: 12 = 1100, 10 = 1010
                        </text>
                        <text x="100" y="135" fill="#e2e8f0" font-size="14" font-family="monospace">a = 12 → 0000 1100  (8+4=12)</text>
                        <text x="100" y="157" fill="#e2e8f0" font-size="14" font-family="monospace">b = 10 → 0000 1010  (8+2=10)</text>
                        <text x="500" y="135" fill="#94a3b8" font-size="12">Each bit position: 128 64 32 16 8 4 2 1</text>
                        <text x="500" y="157" fill="#10b981" font-size="12">bin(12) = '0b1100'  |  bin(10) = '0b1010'</text>

                        <!-- & AND -->
                        <rect x="50" y="195" width="800" height="105" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="225" fill="#10b981" font-size="22" font-weight="bold">&amp;</text>
                        <text x="115" y="225" fill="#10b981" font-size="20" font-weight="bold">Bitwise AND</text>
                        <text x="80" y="252" fill="#e2e8f0" font-size="13" font-family="monospace">1100 &amp; 1010 = 1000 = 8</text>
                        <text x="380" y="252" fill="#94a3b8" font-size="13">a &amp; b = 12 &amp; 10 = 8</text>
                        <text x="80" y="280" fill="#94a3b8" font-size="12">Each bit: 1 AND 1 = 1, anything else = 0</text>
                        <text x="80" y="296" fill="#f59e0b" font-size="12">Use: check if a flag is set | mask out bits</text>

                        <!-- | OR -->
                        <rect x="50" y="320" width="800" height="105" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="350" fill="#3b82f6" font-size="22" font-weight="bold">|</text>
                        <text x="115" y="350" fill="#3b82f6" font-size="20" font-weight="bold">Bitwise OR</text>
                        <text x="80" y="377" fill="#e2e8f0" font-size="13" font-family="monospace">1100 | 1010 = 1110 = 14</text>
                        <text x="380" y="377" fill="#94a3b8" font-size="13">a | b = 12 | 10 = 14</text>
                        <text x="80" y="405" fill="#94a3b8" font-size="12">Each bit: 1 OR 1 = 1, 0 OR 0 = 0</text>
                        <text x="80" y="421" fill="#f59e0b" font-size="12">Use: combine flags | turn on a bit</text>

                        <!-- ^ XOR -->
                        <rect x="50" y="445" width="800" height="105" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="475" fill="#f59e0b" font-size="22" font-weight="bold">^</text>
                        <text x="115" y="475" fill="#f59e0b" font-size="20" font-weight="bold">Bitwise XOR (Exclusive OR)</text>
                        <text x="80" y="502" fill="#e2e8f0" font-size="13" font-family="monospace">1100 ^ 1010 = 0110 = 6</text>
                        <text x="380" y="502" fill="#94a3b8" font-size="13">a ^ b = 12 ^ 10 = 6</text>
                        <text x="80" y="530" fill="#94a3b8" font-size="12">Each bit: different = 1, same = 0</text>
                        <text x="80" y="546" fill="#f59e0b" font-size="12">Use: toggle a flag | simple encryption</text>

                        <!-- ~ NOT -->
                        <rect x="50" y="570" width="800" height="90" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="80" y="600" fill="#ec4899" font-size="22" font-weight="bold">~</text>
                        <text x="115" y="600" fill="#ec4899" font-size="20" font-weight="bold">Bitwise NOT (Complement)</text>
                        <text x="80" y="627" fill="#e2e8f0" font-size="13" font-family="monospace">~12 = -13  |  ~a = -(a+1)</text>
                        <text x="380" y="627" fill="#94a3b8" font-size="13">Flips ALL bits (incl. sign bit)</text>
                        <text x="80" y="650" fill="#f59e0b" font-size="12">Result is always -(n+1) for integer n</text>

                        <!-- << Left Shift -->
                        <rect x="50" y="680" width="380" height="90" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="80" y="710" fill="#8b5cf6" font-size="22" font-weight="bold">&lt;&lt;</text>
                        <text x="130" y="710" fill="#8b5cf6" font-size="20" font-weight="bold">Left Shift</text>
                        <text x="80" y="737" fill="#e2e8f0" font-size="13" font-family="monospace">12 &lt;&lt; 1 = 24  (×2 each shift)</text>
                        <text x="80" y="758" fill="#94a3b8" font-size="12">1100 → 11000 (add 0 on right)</text>

                        <!-- >> Right Shift -->
                        <rect x="470" y="680" width="380" height="90" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="500" y="710" fill="#06b6d4" font-size="22" font-weight="bold">&gt;&gt;</text>
                        <text x="550" y="710" fill="#06b6d4" font-size="20" font-weight="bold">Right Shift</text>
                        <text x="500" y="737" fill="#e2e8f0" font-size="13" font-family="monospace">12 &gt;&gt; 1 = 6   (÷2 each shift)</text>
                        <text x="500" y="758" fill="#94a3b8" font-size="12">1100 → 0110 (remove rightmost bit)</text>

                        <!-- Practical use -->
                        <rect x="50" y="790" width="800" height="55" fill="#1e293b" stroke="#f97316" stroke-width="2" rx="8"/>
                        <text x="450" y="818" text-anchor="middle" fill="#f97316" font-size="16" font-weight="bold">
                            Real Use: Game Ability Flags!
                        </text>
                        <text x="450" y="838" text-anchor="middle" fill="#e2e8f0" font-size="13" font-family="monospace">
                            FIRE=1  ICE=2  POISON=4  STUN=8  |  abilities = FIRE | POISON = 5
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px; font-size: 20px;">
                        🎮 Maya's Ability Flag System (Real Game Use!)
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Using Bitwise OR to Combine Flags</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Each ability is a power of 2 (single bit)
FIRE   = 1   # 0001
ICE    = 2   # 0010
POISON = 4   # 0100
STUN   = 8   # 1000
BLIND  = 16  # 10000

# Give character multiple abilities using OR (|)
mage_abilities = FIRE | ICE        # 0011 = 3
rogue_abilities = POISON | STUN    # 1100 = 12
all_abilities   = FIRE | ICE | POISON | STUN  # 1111 = 15

print(f"Mage: {bin(mage_abilities)}")    # 0b11
print(f"Rogue: {bin(rogue_abilities)}")  # 0b1100</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Using Bitwise AND to Check a Flag</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
mage_abilities = FIRE | ICE  # = 3 = 0b11

# Check if mage has FIRE ability (using AND)
has_fire = bool(mage_abilities & FIRE)   # 0011 & 0001 = 0001 = 1 → True
has_stun = bool(mage_abilities & STUN)   # 0011 & 1000 = 0000 = 0 → False

print(f"Has fire: {has_fire}")   # True
print(f"Has stun: {has_stun}")   # False

# Shifts: multiply/divide by powers of 2
damage = 10
print(damage << 1)  # 20 (×2)
print(damage << 2)  # 40 (×4)
print(damage >> 1)  # 5  (÷2)</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BITWISE OPERATORS – MAYA'S ABILITY FLAG SYSTEM

print("=" * 65)
print("⚡ BITWISE OPERATORS – ALL 6 DEMONSTRATED")
print("=" * 65)
print()

a, b = 12, 10
print(f"a = {a} ({bin(a)})   b = {b} ({bin(b)})")
print()

print("ALL BITWISE OPERATIONS:")
print("-" * 65)
print(f"  a & b  = {a} & {b}  = {a & b:<4}  ({bin(a & b)})  AND")
print(f"  a | b  = {a} | {b}  = {a | b:<4}  ({bin(a | b)})  OR")
print(f"  a ^ b  = {a} ^ {b}  = {a ^ b:<4}  ({bin(a ^ b)})  XOR")
print(f"  ~a     = ~{a}     = {~a:<4}           NOT")
print(f"  a << 1 = {a} << 1 = {a << 1:<4}  ({bin(a << 1)}) LEFT SHIFT (x2)")
print(f"  a >> 1 = {a} >> 1 = {a >> 1:<4}  ({bin(a >> 1)})   RIGHT SHIFT (÷2)")
print()

# MAYA'S ABILITY FLAG SYSTEM
print("🎮 MAYA'S GAME: ABILITY FLAG SYSTEM")
print("-" * 65)

# Define abilities as powers of 2
FIRE   = 1    # 0001
ICE    = 2    # 0010
POISON = 4    # 0100
STUN   = 8    # 1000
BLIND  = 16   # 10000

# Create character ability sets
mage_abilities  = FIRE | ICE          # 3  = 0011
rogue_abilities = POISON | STUN       # 12 = 1100
boss_abilities  = FIRE | POISON | STUN | BLIND  # 29

print(f"  Mage  abilities: {bin(mage_abilities)}  = {mage_abilities}")
print(f"  Rogue abilities: {bin(rogue_abilities)} = {rogue_abilities}")
print(f"  Boss  abilities: {bin(boss_abilities)} = {boss_abilities}")
print()

# Check ability with AND
def has_ability(character_flags, ability):
    return bool(character_flags & ability)

print("CHECKING MAGE'S ABILITIES:")
for name, flag in [("FIRE",FIRE),("ICE",ICE),("POISON",POISON),("STUN",STUN)]:
    result = has_ability(mage_abilities, flag)
    icon = "✅" if result else "❌"
    print(f"  {icon} Mage has {name}: {result}")
print()

# Left/right shift = multiply/divide by 2
base_damage = 10
print("SHIFT OPERATORS (power-of-2 math):")
print(f"  base_damage = {base_damage}")
print(f"  << 1 (x2)  = {base_damage << 1}")
print(f"  << 2 (x4)  = {base_damage << 2}")
print(f"  << 3 (x8)  = {base_damage << 3}")
print(f"  >> 1 (÷2)  = {base_damage >> 1}")`,
                explanation: `⚡ <strong>Bitwise Operators Mastered!</strong><br><br>

<strong>All 6 Operators:</strong><br>
• <code>&amp;</code> AND — bits both 1 → 1<br>
• <code>|</code> OR  — any bit 1 → 1<br>
• <code>^</code> XOR — bits different → 1<br>
• <code>~</code> NOT — flip all bits<br>
• <code>&lt;&lt;</code> Left shift — multiply by 2<br>
• <code>&gt;&gt;</code> Right shift — divide by 2<br><br>

<strong>Maya's Real Use:</strong><br>
"I use | to combine ability flags and & to check them!" ⚡`
            }
        },

        // ─────────────────────────────────────────────────────────────
        //  SECTION 6 – OPERATOR PRECEDENCE
        // ─────────────────────────────────────────────────────────────
        {
            id: "operator-precedence",
            title: "📊 Operator Precedence – Order of Operations",
            content: `
                <h3>📊 Operator Precedence – Which Runs First?</h3>

                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Just like math (BODMAS/PEMDAS), Python has rules about which operators
                    run first. Getting this wrong causes subtle bugs that are hard to find!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎯</div>
                        <h4 class="beginner-tip-title">Maya's Golden Rule: When In Doubt, Use Parentheses!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        You don't need to memorise the whole precedence table.
                        Just add <strong>parentheses</strong> to make your intention crystal clear!
                    </p>
                    <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# Confusing — what does this do?
result = 2 + 3 * 4 - 1

# Crystal clear with parentheses!
result = 2 + (3 * 4) - 1    # = 13</pre>
                </div>

                <div class="visual-container">
                    <h4>📊 Operator Precedence Table – Highest to Lowest</h4>
                    <svg viewBox="0 0 900 740" style="max-width:100%;height:auto;">
                        <rect width="900" height="740" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            Operator Precedence – Highest to Lowest
                        </text>
                        <text x="450" y="58" text-anchor="middle" fill="#94a3b8" font-size="13">
                            Higher = runs FIRST | Lower = runs LAST
                        </text>

                        <!-- Header -->
                        <rect x="50" y="72" width="800" height="38" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="6"/>
                        <text x="120" y="97" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="bold">Priority</text>
                        <text x="340" y="97" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="bold">Operator</text>
                        <text x="640" y="97" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="bold">Description</text>

                        <!-- Row 1 - () -->
                        <rect x="50" y="118" width="800" height="46" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="4"/>
                        <text x="120" y="147" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">1 ⬆️ HIGHEST</text>
                        <text x="340" y="147" text-anchor="middle" fill="#10b981" font-size="16" font-family="monospace">( )</text>
                        <text x="640" y="147" text-anchor="middle" fill="#e2e8f0" font-size="13">Parentheses – always first!</text>

                        <!-- Row 2 - ** -->
                        <rect x="50" y="172" width="800" height="46" fill="#1e293b" stroke="#f97316" stroke-width="2" rx="4"/>
                        <text x="120" y="201" text-anchor="middle" fill="#f97316" font-size="14">2</text>
                        <text x="340" y="201" text-anchor="middle" fill="#f97316" font-size="16" font-family="monospace">**</text>
                        <text x="640" y="201" text-anchor="middle" fill="#e2e8f0" font-size="13">Exponentiation (right to left!)</text>

                        <!-- Row 3 - Unary -->
                        <rect x="50" y="226" width="800" height="46" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="4"/>
                        <text x="120" y="255" text-anchor="middle" fill="#ec4899" font-size="14">3</text>
                        <text x="340" y="255" text-anchor="middle" fill="#ec4899" font-size="16" font-family="monospace">+x  -x  ~x</text>
                        <text x="640" y="255" text-anchor="middle" fill="#e2e8f0" font-size="13">Unary plus, minus, bitwise NOT</text>

                        <!-- Row 4 - * / // % -->
                        <rect x="50" y="280" width="800" height="46" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="4"/>
                        <text x="120" y="309" text-anchor="middle" fill="#f59e0b" font-size="14">4</text>
                        <text x="340" y="309" text-anchor="middle" fill="#f59e0b" font-size="16" font-family="monospace">*  /  //  %</text>
                        <text x="640" y="309" text-anchor="middle" fill="#e2e8f0" font-size="13">Multiply, Divide, Floor div, Modulo</text>

                        <!-- Row 5 - + - -->
                        <rect x="50" y="334" width="800" height="46" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="4"/>
                        <text x="120" y="363" text-anchor="middle" fill="#3b82f6" font-size="14">5</text>
                        <text x="340" y="363" text-anchor="middle" fill="#3b82f6" font-size="16" font-family="monospace">+  -</text>
                        <text x="640" y="363" text-anchor="middle" fill="#e2e8f0" font-size="13">Addition and Subtraction</text>

                        <!-- Row 6 - Bitwise shift -->
                        <rect x="50" y="388" width="800" height="46" fill="#1e293b" stroke="#8b5cf6" stroke-width="2" rx="4"/>
                        <text x="120" y="417" text-anchor="middle" fill="#8b5cf6" font-size="14">6</text>
                        <text x="340" y="417" text-anchor="middle" fill="#8b5cf6" font-size="16" font-family="monospace">&lt;&lt;  &gt;&gt;</text>
                        <text x="640" y="417" text-anchor="middle" fill="#e2e8f0" font-size="13">Bitwise shift left/right</text>

                        <!-- Row 7 - Bitwise & -->
                        <rect x="50" y="442" width="800" height="46" fill="#1e293b" stroke="#06b6d4" stroke-width="2" rx="4"/>
                        <text x="120" y="471" text-anchor="middle" fill="#06b6d4" font-size="14">7</text>
                        <text x="340" y="471" text-anchor="middle" fill="#06b6d4" font-size="16" font-family="monospace">&amp;</text>
                        <text x="640" y="471" text-anchor="middle" fill="#e2e8f0" font-size="13">Bitwise AND</text>

                        <!-- Row 8 - ^ -->
                        <rect x="50" y="496" width="800" height="46" fill="#1e293b" stroke="#14b8a6" stroke-width="2" rx="4"/>
                        <text x="120" y="525" text-anchor="middle" fill="#14b8a6" font-size="14">8</text>
                        <text x="340" y="525" text-anchor="middle" fill="#14b8a6" font-size="16" font-family="monospace">^</text>
                        <text x="640" y="525" text-anchor="middle" fill="#e2e8f0" font-size="13">Bitwise XOR</text>

                        <!-- Row 9 - | -->
                        <rect x="50" y="550" width="800" height="46" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="4"/>
                        <text x="120" y="579" text-anchor="middle" fill="#10b981" font-size="14">9</text>
                        <text x="340" y="579" text-anchor="middle" fill="#10b981" font-size="16" font-family="monospace">|</text>
                        <text x="640" y="579" text-anchor="middle" fill="#e2e8f0" font-size="13">Bitwise OR</text>

                        <!-- Row 10 - Comparisons -->
                        <rect x="50" y="604" width="800" height="46" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="4"/>
                        <text x="120" y="633" text-anchor="middle" fill="#ef4444" font-size="14">10</text>
                        <text x="340" y="633" text-anchor="middle" fill="#ef4444" font-size="14" font-family="monospace">==  !=  &gt;  &lt;  &gt;=  &lt;=  is  in</text>
                        <text x="640" y="633" text-anchor="middle" fill="#e2e8f0" font-size="13">Comparisons, membership, identity</text>

                        <!-- Row 11 - not -->
                        <rect x="50" y="658" width="800" height="38" fill="#1e293b" stroke="#94a3b8" stroke-width="2" rx="4"/>
                        <text x="120" y="682" text-anchor="middle" fill="#94a3b8" font-size="14">11</text>
                        <text x="340" y="682" text-anchor="middle" fill="#94a3b8" font-size="16" font-family="monospace">not</text>
                        <text x="640" y="682" text-anchor="middle" fill="#e2e8f0" font-size="13">Logical NOT</text>

                        <!-- Row 12 - and or -->
                        <rect x="50" y="704" width="800" height="30" fill="#1e293b" stroke="#64748b" stroke-width="2" rx="4"/>
                        <text x="120" y="724" text-anchor="middle" fill="#64748b" font-size="13">12 ⬇️ LOWEST</text>
                        <text x="340" y="724" text-anchor="middle" fill="#64748b" font-size="15" font-family="monospace">and  or</text>
                        <text x="640" y="724" text-anchor="middle" fill="#e2e8f0" font-size="12">Logical AND / OR — last to run</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px; font-size: 20px;">
                        🔍 Precedence in Practice – Maya's Bug Hunt
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Classic Precedence Surprises</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# * before +
print(2 + 3 * 4)      # 14, NOT 20!  (* runs first)
print((2 + 3) * 4)    # 20  (force + first with ())

# ** before unary -
print(-2 ** 2)         # -4, NOT 4!  (** runs before -)
print((-2) ** 2)       # 4   (force - first)

# not before and before or
x = True or False and False   # True! (and runs before or)
# Reads as: True or (False and False) = True or False = True

# Comparison chain
a = 1
print(a == 1 == True)  # True! Chained comparison!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Maya's Damage Formula Precedence</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
base = 20
level = 5
crit  = True
armor = 8

# BAD – relies on knowing precedence order!
damage = base + level * 3 - armor * (1 if not crit else 0)

# GOOD – parentheses make intent obvious!
bonus     = level * 3
reduction = armor * (0 if crit else 1)
damage    = base + bonus - reduction

print(f"Damage: {base} + {bonus} - {reduction} = {damage}")</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# OPERATOR PRECEDENCE – UNDERSTANDING THE ORDER

print("=" * 65)
print("📊 OPERATOR PRECEDENCE DEMONSTRATIONS")
print("=" * 65)
print()

# ARITHMETIC PRECEDENCE
print("⚔️  ARITHMETIC PRECEDENCE:")
print("-" * 65)
print(f"  2 + 3 * 4       = {2 + 3 * 4}    (* first, then +)")
print(f"  (2 + 3) * 4     = {(2 + 3) * 4}    (parens override)")
print(f"  10 - 4 / 2      = {10 - 4 / 2}   (/ first, then -)")
print(f"  10 / 2 ** 2     = {10 / 2 ** 2}   (** first, then /)")
print(f"  -2 ** 2         = {-2 ** 2}    (** before unary -!)")
print(f"  (-2) ** 2       = {(-2) ** 2}     (force unary - first)")
print()

# COMPARISON + LOGICAL PRECEDENCE
print("🧠 COMPARISON + LOGICAL PRECEDENCE:")
print("-" * 65)
a, b, c = 5, 10, 15

# and before or
r1 = True or False and False
print(f"  True or False and False    = {r1}  (and first!)")
r2 = (True or False) and False
print(f"  (True or False) and False  = {r2} (parens change it!)")
print()

# not before and
r3 = not False and True
print(f"  not False and True         = {r3}  (not first!)")
r4 = not (False and True)
print(f"  not (False and True)       = {r4}  (parens change it!)")
print()

# MAYA'S GAME EXAMPLES
print("🎮 MAYA'S DAMAGE CALCULATION:")
print("-" * 65)
base_damage = 20
level       = 5
is_crit     = True
armor       = 8

# Without parens – relies on precedence
dmg1 = base_damage + level * 3 - armor

# With parens – explicit and readable
bonus  = level * 3
dmg2   = base_damage + bonus - armor
crit   = dmg2 * 2 if is_crit else dmg2

print(f"  base={base_damage}, level={level}, armor={armor}, crit={is_crit}")
print(f"  Damage formula: {base_damage} + ({level} * 3) - {armor} = {dmg2}")
print(f"  With crit (x2): {crit}")
print()

# Precedence gotcha with in + not
items = ["sword", "shield"]
has_no_bow = "bow" not in items   # "not in" is ONE operator!
print(f"  'bow' not in items  → {has_no_bow}")
print(f"  not 'bow' in items  → {not 'bow' in items}  (same result, but confusing!)")
print()
print("💡 Always use parentheses when unsure!")`,
                explanation: `📊 <strong>Operator Precedence Mastered!</strong><br><br>

<strong>Key Priority Order:</strong><br>
1. <code>()</code> Parentheses — always first!<br>
2. <code>**</code> Exponentiation<br>
3. <code>* / // %</code> Multiply/Divide<br>
4. <code>+ -</code> Add/Subtract<br>
5. Comparisons: <code>== != &gt; &lt;</code><br>
6. <code>not</code> then <code>and</code> then <code>or</code><br><br>

<strong>Maya's Golden Rule:</strong><br>
"When in doubt, add parentheses!" 📊`
            }
        },

    ], // end sections

    // ─────────────────────────────────────────────────────────────
    //  PRACTICE EXERCISES – 20 TOTAL
    // ─────────────────────────────────────────────────────────────
    practiceExercises: [
        {
            id: "ex1", difficulty: "Easy",
            title: "Exercise 1: Basic Arithmetic",
            description: "Use all 7 arithmetic operators",
            starterCode: `a = 25
b = 7
# Calculate and print results for all 7 operators
`,
            solution: `a, b = 25, 7
print(f"a + b  = {a + b}")
print(f"a - b  = {a - b}")
print(f"a * b  = {a * b}")
print(f"a / b  = {a / b:.4f}")
print(f"a // b = {a // b}")
print(f"a % b  = {a % b}")
print(f"a ** b = {a ** b}")`,
            explanation: "All 7 arithmetic operators used! Remember / always returns float! ⚔️"
        },
        {
            id: "ex2", difficulty: "Easy",
            title: "Exercise 2: Modulo Patterns",
            description: "Use % for even/odd and cycling",
            starterCode: `# 1. Check if 42 is even or odd
# 2. Print numbers 0-9, mark every 3rd
`,
            solution: `n = 42
print("EVEN/ODD:")
print(f"  {n} % 2 = {n % 2}")
print(f"  {n} is {'even' if n % 2 == 0 else 'odd'}")
print()

print("CYCLING EVERY 3:")
for i in range(10):
    marker = " ← every 3rd!" if i % 3 == 0 else ""
    print(f"  {i}{marker}")`,
            explanation: "Modulo mastered! % is essential for cycles and even/odd checks! 🔄"
        },
        {
            id: "ex3", difficulty: "Easy",
            title: "Exercise 3: Assignment Shorthand",
            description: "Use all shorthand assignment operators",
            starterCode: `score = 100
# Use +=, -=, *=, /=, //=, %=, **= on score
# Print after each operation
`,
            solution: `score = 100
print(f"Start:  {score}")
score += 50;   print(f"+= 50:  {score}")
score -= 30;   print(f"-= 30:  {score}")
score *= 2;    print(f"*= 2:   {score}")
score /= 4;    print(f"/= 4:   {score}")
score //= 3;   print(f"//= 3:  {score}")
score %= 7;    print(f"%= 7:   {score}")
score **= 2;   print(f"**= 2:  {score}")`,
            explanation: "Shorthand operators mastered! Much cleaner than score = score + 50! 📝"
        },
        {
            id: "ex4", difficulty: "Easy",
            title: "Exercise 4: Multiple Assignment",
            description: "Use Python's multiple assignment features",
            starterCode: `# 1. Assign x, y, z = 10, 20, 30 in one line
# 2. Set health = mana = stamina = 100
# 3. Swap x and y without a temp variable
`,
            solution: `# Multiple assignment
x, y, z = 10, 20, 30
print(f"x={x}, y={y}, z={z}")

# Chain assignment
health = mana = stamina = 100
print(f"health={health}, mana={mana}, stamina={stamina}")

# Swap
x, y = y, x
print(f"After swap: x={x}, y={y}")

# Unpack from list
coords = [45, 30, 10]
px, py, pz = coords
print(f"Position: ({px}, {py}, {pz})")`,
            explanation: "Multiple assignment mastered! Python's swap trick is elegant! 🎯"
        },
        {
            id: "ex5", difficulty: "Easy",
            title: "Exercise 5: Membership Operators",
            description: "Use in and not in to check collections",
            starterCode: `inventory = ["sword", "shield", "potion", "rope"]
banned    = ["cursed_blade"]
message   = "Hello from Python!"

# Check multiple items with in and not in
`,
            solution: `inventory = ["sword", "shield", "potion", "rope"]
banned    = ["cursed_blade"]
message   = "Hello from Python!"

# List membership
for item in ["sword", "bow", "potion"]:
    icon = "✅" if item in inventory else "❌"
    print(f"  {icon} '{item}' in inventory: {item in inventory}")

print()
# not in
print(f"  cursed_blade not in inventory: {'cursed_blade' not in inventory}")

# String membership
print(f"  'Python' in message: {'Python' in message}")
print(f"  'Java' not in message: {'Java' not in message}")`,
            explanation: "Membership operators mastered! in works on lists, strings, dicts, sets! 🎯"
        },
        {
            id: "ex6", difficulty: "Easy",
            title: "Exercise 6: Identity Operators",
            description: "Use is and is not for identity checks",
            starterCode: `x = None
y = [1, 2, 3]
z = [1, 2, 3]
w = y

# Check identity with is and is not
`,
            solution: `x = None
y = [1, 2, 3]
z = [1, 2, 3]
w = y

print(f"x is None:       {x is None}")
print(f"x is not None:   {x is not None}")
print()
print(f"y == z:          {y == z}  (same values)")
print(f"y is z:          {y is z}  (different objects!)")
print(f"y is w:          {y is w}  (SAME object!)")
print()
print(f"id(y) = {id(y)}")
print(f"id(z) = {id(z)}")
print(f"id(w) = {id(w)}")`,
            explanation: "Identity operators mastered! is checks the object, not the value! 🔬"
        },
        {
            id: "ex7", difficulty: "Medium",
            title: "Exercise 7: RPG Damage Calculator",
            description: "Use arithmetic operators to build a damage formula",
            starterCode: `base_damage = 25
strength    = 8
level       = 5
is_critical = True
armor       = 10

# Calculate: (base + strength * 2 + level) - armor
# If critical, double the result
`,
            solution: `base_damage = 25
strength    = 8
level       = 5
is_critical = True
armor       = 10

raw_damage  = base_damage + strength * 2 + level
net_damage  = raw_damage - armor
final       = net_damage * 2 if is_critical else net_damage

print("DAMAGE CALCULATION:")
print(f"  Base:    {base_damage}")
print(f"  Bonus:   strength({strength}) x2 + level({level}) = {strength*2+level}")
print(f"  Raw:     {raw_damage}")
print(f"  Armor:   -{armor}")
print(f"  Net:     {net_damage}")
if is_critical:
    print(f"  CRITICAL x2!")
print(f"  Final:   {final}")`,
            explanation: "Damage calculator built! Operator precedence matters in game math! ⚔️"
        },
        {
            id: "ex8", difficulty: "Medium",
            title: "Exercise 8: Gold System",
            description: "Use // and % to convert gold to coins",
            starterCode: `total_copper = 12567

# Convert to: gold (100 copper), silver (10 copper), copper
# Use // and %
`,
            solution: `total_copper = 12567

gold   = total_copper // 1000
remain = total_copper % 1000
silver = remain // 10
copper = remain % 10

print(f"  {total_copper} copper coins =")
print(f"  {gold} gold  +  {silver} silver  +  {copper} copper")
print()
# Verify
verify = gold * 1000 + silver * 10 + copper
print(f"  Verification: {gold}*1000 + {silver}*10 + {copper} = {verify}")
print(f"  Correct: {verify == total_copper}")`,
            explanation: "Currency conversion using // and %! The perfect pair for coin systems! 💰"
        },
        {
            id: "ex9", difficulty: "Medium",
            title: "Exercise 9: EXP and Levelling",
            description: "Use // and % to calculate level and progress",
            starterCode: `total_exp = 8750
exp_per_level = 1000

# Calculate: current level, progress to next, percent
`,
            solution: `total_exp = 8750
exp_per_level = 1000

level    = total_exp // exp_per_level
progress = total_exp % exp_per_level
percent  = (progress / exp_per_level) * 100
bar_full = progress // (exp_per_level // 10)
bar      = "█" * bar_full + "░" * (10 - bar_full)

print(f"  Total EXP:  {total_exp}")
print(f"  Level:      {level}")
print(f"  Progress:   {progress}/{exp_per_level}")
print(f"  Percent:    {percent:.1f}%")
print(f"  Bar:        [{bar}]")`,
            explanation: "Level system built with // and %! Classic use of floor div + modulo! ⭐"
        },
        {
            id: "ex10", difficulty: "Medium",
            title: "Exercise 10: Inventory System",
            description: "Build a complete inventory checker with in/not in",
            starterCode: `inventory  = ["sword", "shield", "potion", "magic_key", "torch"]
required   = ["magic_key", "sword"]
forbidden  = ["cursed_blade", "dark_orb"]

# Check if player can enter boss room:
# must have all required items and no forbidden items
`,
            solution: `inventory  = ["sword", "shield", "potion", "magic_key", "torch"]
required   = ["magic_key", "sword"]
forbidden  = ["cursed_blade", "dark_orb"]

print("INVENTORY:", inventory)
print()

has_all_required = all(item in inventory for item in required)
has_no_forbidden = all(item not in inventory for item in forbidden)
can_enter        = has_all_required and has_no_forbidden

print("REQUIRED ITEMS:")
for item in required:
    have = item in inventory
    print(f"  {'✅' if have else '❌'} {item}: {have}")

print()
print("FORBIDDEN ITEMS:")
for item in forbidden:
    has  = item in inventory
    safe = not has
    print(f"  {'✅ Safe' if safe else '❌ DANGER'} {item}: present={has}")

print()
print(f"  Can enter boss room: {can_enter}")`,
            explanation: "Inventory system built with in/not in! all() with in is very Pythonic! 🗡️"
        },
        {
            id: "ex11", difficulty: "Medium",
            title: "Exercise 11: Precedence Puzzles",
            description: "Predict results before running — test your precedence knowledge",
            starterCode: `# Predict the output BEFORE running each line!
# Then run to check your answers

print(2 + 3 * 4)
print(10 - 2 ** 3)
print(not True or False)
print(True or False and False)
print(6 // 4 + 3 % 2)
`,
            solution: `# PREDICTIONS FIRST:
# 2 + 3 * 4        → 14  (* before +)
# 10 - 2 ** 3      → 2   (** before -)
# not True or False → False (not before or)
# True or F and F  → True (and before or)
# 6//4 + 3%2       → 2   (// and % before +)

print("RESULTS (check your predictions!):")
print(f"  2 + 3 * 4         = {2 + 3 * 4}   (* before +)")
print(f"  10 - 2 ** 3       = {10 - 2 ** 3}    (** before -)")
print(f"  not True or False = {not True or False}  (not before or)")
print(f"  True or F and F   = {True or False and False}   (and before or)")
print(f"  6//4 + 3%2        = {6//4 + 3%2}    (// % before +)")`,
            explanation: "Precedence puzzles solved! Parentheses are always safest! 📊"
        },
        {
            id: "ex12", difficulty: "Medium",
            title: "Exercise 12: Bitwise Flags",
            description: "Use bitwise operators to manage game permissions",
            starterCode: `# Define permissions as powers of 2
READ    = 1   # 0001
WRITE   = 2   # 0010
EXECUTE = 4   # 0100
ADMIN   = 8   # 1000

# Create user with READ + WRITE
# Check if user has EXECUTE
# Add EXECUTE permission
`,
            solution: `READ    = 1
WRITE   = 2
EXECUTE = 4
ADMIN   = 8

# Create permissions
user_perms = READ | WRITE    # 0011 = 3
admin_perms = READ | WRITE | EXECUTE | ADMIN  # 1111 = 15

print(f"User permissions: {bin(user_perms)} = {user_perms}")

def has_perm(perms, flag):
    return bool(perms & flag)

print(f"  READ:    {has_perm(user_perms, READ)}")
print(f"  WRITE:   {has_perm(user_perms, WRITE)}")
print(f"  EXECUTE: {has_perm(user_perms, EXECUTE)}")
print(f"  ADMIN:   {has_perm(user_perms, ADMIN)}")

# Grant EXECUTE
user_perms |= EXECUTE
print(f"After granting EXECUTE: {bin(user_perms)}")
print(f"  EXECUTE: {has_perm(user_perms, EXECUTE)}")`,
            explanation: "Bitwise flags mastered! | to combine, & to check — used in real OS systems! ⚡"
        },
        {
            id: "ex13", difficulty: "Medium",
            title: "Exercise 13: String Operators",
            description: "Use + and * string operators creatively",
            starterCode: `player = "Maya"
level  = 5
separator = "-"

# Build: a header, health bar, game title using + and *
`,
            solution: `player    = "Maya"
level     = 5
separator = "="

# String concatenation and repetition
title  = "⚔️ " + player + "'s Adventure ⚔️"
border = separator * len(title)

# Health bar
health     = 75
max_health = 100
filled     = int((health / max_health) * 20)
bar        = "█" * filled + "░" * (20 - filled)

print(border)
print(title)
print(border)
print(f"Level: {level}")
print(f"Health: [{bar}] {health}/{max_health}")
print(border)
print("Items: " + ", ".join(["sword", "potion", "key"]))`,
            explanation: "String + and * used creatively! Great for game UIs! 🎮"
        },
        {
            id: "ex14", difficulty: "Hard",
            title: "Exercise 14: Complete Stat Calculator",
            description: "Build a full RPG stat calculator",
            starterCode: `def calc_stats(base_hp, base_mp, base_atk, level, equipment):
    # hp = base_hp + level * 10 + equipment.get('hp_bonus', 0)
    # mp = base_mp + level * 5  + equipment.get('mp_bonus', 0)
    # atk = base_atk + level * 3 + equipment.get('atk_bonus', 0)
    # def = level * 2 + equipment.get('def_bonus', 0)
    # Return as dict
    pass

equip = {"hp_bonus": 50, "atk_bonus": 15, "def_bonus": 10}
print(calc_stats(100, 50, 20, 10, equip))
`,
            solution: `def calc_stats(base_hp, base_mp, base_atk, level, equipment):
    hp  = base_hp  + level * 10 + equipment.get("hp_bonus",  0)
    mp  = base_mp  + level * 5  + equipment.get("mp_bonus",  0)
    atk = base_atk + level * 3  + equipment.get("atk_bonus", 0)
    df  = level * 2              + equipment.get("def_bonus", 0)
    spd = level + equipment.get("spd_bonus", 0)
    
    return {"hp": hp, "mp": mp, "atk": atk, "def": df, "spd": spd}

equip = {"hp_bonus": 50, "atk_bonus": 15, "def_bonus": 10}
stats = calc_stats(100, 50, 20, 10, equip)

print("CHARACTER STATS:")
for stat, value in stats.items():
    bar = "█" * (value // 10) if value <= 200 else "█" * 20
    print(f"  {stat.upper():4}: {value:4}  [{bar}]")`,
            explanation: "Full stat calculator built! Arithmetic operators power RPG systems! 📊"
        },
        {
            id: "ex15", difficulty: "Hard",
            title: "Exercise 15: Turn-Based Battle System",
            description: "Use operators to build a complete battle round",
            starterCode: `def battle_round(attacker, defender):
    # Calculate damage: atk - def, min 1
    # Apply damage to defender hp
    # Check if defender is alive (hp > 0)
    # Return updated defender and result message
    pass
`,
            solution: `def battle_round(attacker, defender):
    raw    = attacker["atk"] - defender["def"]
    damage = max(1, raw)             # minimum 1 damage
    
    defender = dict(defender)        # copy
    defender["hp"] -= damage
    defender["hp"] = max(0, defender["hp"])
    
    alive  = defender["hp"] > 0
    result = f"{attacker['name']} hits {defender['name']} for {damage}!"
    if not alive:
        result += f" {defender['name']} is defeated!"
    else:
        result += f" {defender['name']} has {defender['hp']} HP left."
    
    return defender, result

hero  = {"name": "Maya",   "hp": 80, "atk": 25, "def": 10}
enemy = {"name": "Dragon", "hp": 50, "atk": 30, "def": 5}

print("BATTLE:")
for rnd in range(5):
    if hero["hp"] <= 0 or enemy["hp"] <= 0:
        break
    enemy, msg1 = battle_round(hero, enemy)
    print(f"  Round {rnd+1}: {msg1}")
    if enemy["hp"] > 0:
        hero, msg2 = battle_round(enemy, hero)
        print(f"  Round {rnd+1}: {msg2}")`,
            explanation: "Battle system complete! max(), -= and > operators power it all! ⚔️"
        },
        {
            id: "ex16", difficulty: "Hard",
            title: "Exercise 16: Walrus Operator",
            description: "Use := in while loops and if statements",
            starterCode: `import random

# Use walrus operator to:
# 1. Roll dice until 6
# 2. Read items from a list until empty
# 3. Find first item matching condition
`,
            solution: `import random
random.seed(42)

# 1. Dice roll with walrus
print("DICE ROLL (rolling until 6):")
rolls = 0
while (roll := random.randint(1, 6)) != 6:
    rolls += 1
    print(f"  Rolled: {roll}")
print(f"  Got 6! Took {rolls + 1} rolls.")
print()

# 2. Process list with walrus
print("PROCESSING ITEMS:")
items = ["sword", "potion", "shield", "key"]
index = 0
while index < len(items) and (item := items[index]):
    print(f"  Processing: {item}")
    index += 1
print()

# 3. Find first item matching condition
print("FINDING FIRST WEAPON:")
inventory = ["potion", "rope", "sword", "key", "shield"]
weapons   = ["sword", "bow", "axe", "staff"]
weapon    = next((item for item in inventory if item in weapons), None)
print(f"  First weapon found: {weapon}")`,
            explanation: "Walrus operator mastered! := assigns and returns in one step! 🎯"
        },
        {
            id: "ex17", difficulty: "Hard",
            title: "Exercise 17: Bit Manipulation Game Flags",
            description: "Build a complete flag-based ability system",
            starterCode: `# Define abilities as bits, build a character with
# multiple abilities, check/add/remove them
FIRE = 1; ICE = 2; LIGHTNING = 4; HEAL = 8; SHIELD = 16; SUMMON = 32
`,
            solution: `FIRE = 1; ICE = 2; LIGHTNING = 4; HEAL = 8; SHIELD = 16; SUMMON = 32
ALL_ABILITIES = [("FIRE", FIRE), ("ICE", ICE), ("LIGHTNING", LIGHTNING),
                 ("HEAL", HEAL), ("SHIELD", SHIELD), ("SUMMON", SUMMON)]

def show_abilities(name, flags):
    print(f"  {name} ({bin(flags)}):")
    for aname, flag in ALL_ABILITIES:
        icon = "✅" if flags & flag else "  "
        print(f"    {icon} {aname}")

def grant(flags, ability):  return flags | ability
def revoke(flags, ability): return flags & ~ability
def has(flags, ability):    return bool(flags & ability)

mage  = FIRE | ICE | HEAL
rogue = LIGHTNING | SHIELD

print("INITIAL ABILITIES:")
show_abilities("Mage",  mage)
show_abilities("Rogue", rogue)

mage = grant(mage, SUMMON)
print("After granting SUMMON to Mage:")
show_abilities("Mage", mage)

mage = revoke(mage, HEAL)
print("After revoking HEAL from Mage:")
show_abilities("Mage", mage)

# XOR to toggle
mage ^= ICE
print(f"After toggling ICE: has_ice = {has(mage, ICE)}")`,
            explanation: "Bitwise flag system complete! This is how games and OS permissions really work! ⚡"
        },
        {
            id: "ex18", difficulty: "Hard",
            title: "Exercise 18: Operator Overloading Simulation",
            description: "Simulate vector math using operators",
            starterCode: `# Build a Vector2D class that supports
# v1 + v2, v1 - v2, v1 * scalar, v1 == v2
# Used for game positions!
`,
            solution: `class Vector2D:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    
    def __add__(self, other):
        return Vector2D(self.x + other.x, self.y + other.y)
    
    def __sub__(self, other):
        return Vector2D(self.x - other.x, self.y - other.y)
    
    def __mul__(self, scalar):
        return Vector2D(self.x * scalar, self.y * scalar)
    
    def __eq__(self, other):
        return self.x == other.x and self.y == other.y
    
    def magnitude(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5
    
    def __repr__(self):
        return f"Vector2D({self.x}, {self.y})"

player_pos = Vector2D(10, 5)
enemy_pos  = Vector2D(7, 9)
velocity   = Vector2D(3, -1)

new_pos = player_pos + velocity
print(f"Player: {player_pos}")
print(f"After move: {new_pos}")

diff = enemy_pos - player_pos
print(f"Distance vector: {diff}")
print(f"Distance: {diff.magnitude():.2f}")

scaled = velocity * 3
print(f"Velocity x3: {scaled}")
print(f"Same position: {player_pos == enemy_pos}")`,
            explanation: "Operator overloading used for game physics! Operators work on custom objects! 🎮"
        },
        {
            id: "ex19", difficulty: "Hard",
            title: "Exercise 19: Complete Math Expression Parser",
            description: "Calculate stats using all arithmetic operators",
            starterCode: `# Given a character config, calculate all derived stats
config = {
    "base_atk": 30,  "base_def": 15,  "base_spd": 20,
    "level": 12,     "rank": 3,       "element": "fire",
    "is_legendary": True
}
# atk = (base_atk + level*4) * (1 + rank*0.1) * (2 if legendary else 1)
# def = base_def + level*2 + rank**2
# spd = base_spd + level//2 - rank%3
`,
            solution: `config = {
    "base_atk": 30, "base_def": 15, "base_spd": 20,
    "level": 12,    "rank": 3,      "element": "fire",
    "is_legendary": True
}

lvl      = config["level"]
rank     = config["rank"]
leg_mult = 2 if config["is_legendary"] else 1

atk = (config["base_atk"] + lvl * 4) * (1 + rank * 0.1) * leg_mult
def_ = config["base_def"] + lvl * 2 + rank ** 2
spd  = config["base_spd"] + lvl // 2 - rank % 3

elem_bonus = {"fire": 10, "ice": 8, "lightning": 12}.get(config["element"], 0)
atk += elem_bonus

total_power = atk * 0.5 + def_ * 0.3 + spd * 0.2

print("DERIVED STATS:")
print(f"  ATK:  {atk:.1f}  (base+lvl bonus, rank mult, legendary x{leg_mult}, elem+{elem_bonus})")
print(f"  DEF:  {def_:.0f}   (base+lvl, rank squared)")
print(f"  SPD:  {spd:.0f}   (base+lvl//2, -rank%3)")
print(f"  PWR:  {total_power:.1f}  (weighted total)")`,
            explanation: "All operators combined for complex stat calculation! Real RPG math! 📊"
        },
        {
            id: "ex20", difficulty: "Hard",
            title: "Exercise 20: Maya's Complete Game Engine",
            description: "Build a mini game using ALL operator types!",
            starterCode: `# Build Maya's complete mini game engine using:
# - Arithmetic for damage/stats
# - Assignment shorthand for updates
# - Membership for inventory
# - Bitwise for ability flags
# - Precedence-aware expressions
`,
            solution: `import random
random.seed(0)

# ABILITY FLAGS
FIRE = 1; ICE = 2; HEAL = 4; SHIELD = 8

class Character:
    def __init__(self, name, hp, atk, df, abilities=0):
        self.name      = name
        self.hp        = hp
        self.max_hp    = hp
        self.atk       = atk
        self.df        = df
        self.abilities = abilities
        self.inventory = []
    
    def has_ability(self, flag):
        return bool(self.abilities & flag)
    
    def attack(self, target):
        is_crit   = random.randint(1, 10) == 10
        base      = self.atk - target.df
        damage    = max(1, base) * (2 if is_crit else 1)
        
        if self.has_ability(FIRE):
            damage += 5  # fire bonus
        
        target.hp -= damage
        target.hp  = max(0, target.hp)
        
        crit_txt  = " CRITICAL!" if is_crit else ""
        return f"{self.name} hits for {damage}{crit_txt}"
    
    def use_item(self, item):
        if item in self.inventory:
            self.inventory.remove(item)
            if item == "potion":
                heal = 30
                self.hp = min(self.max_hp, self.hp + heal)
                return f"{self.name} used potion! +{heal} HP"
        return "No item!"
    
    def status(self):
        pct  = self.hp / self.max_hp
        bar  = "█" * int(pct * 10) + "░" * (10 - int(pct * 10))
        return f"{self.name:8} HP:[{bar}] {self.hp:3}/{self.max_hp}"

# Create characters
maya  = Character("Maya",   80, 22, 8,  FIRE | HEAL)
enemy = Character("Orc",    60, 18, 5)

maya.inventory = ["potion", "potion"]

print("=" * 55)
print("🎮 MAYA'S MINI BATTLE ENGINE")
print("=" * 55)
print(maya.status())
print(enemy.status())
print()

for round_num in range(1, 8):
    if maya.hp <= 0 or enemy.hp <= 0:
        break
    
    print(f"─── Round {round_num} ───")
    print("  " + maya.attack(enemy))
    
    if enemy.hp > 0:
        print("  " + enemy.attack(maya))
    
    # Auto-heal if low
    if maya.hp < maya.max_hp // 3 and "potion" in maya.inventory:
        print("  " + maya.use_item("potion"))
    
    print(f"  {maya.status()}")
    print(f"  {enemy.status()}")
    print()

winner = "Maya" if enemy.hp <= 0 else "Orc"
print(f"🏆 {winner} wins!")`,
            explanation: `🎉 <strong>ULTIMATE OPERATOR ACHIEVEMENT!</strong><br><br>

You used ALL operator types:<br>
• Arithmetic: damage, healing, HP bars<br>
• Assignment: hp -=, hp = min(...)<br>
• Membership: item in inventory<br>
• Bitwise: ability flags<br>
• Comparison + Logical: game conditions<br><br>

<strong>You're now an operator master! 🏆</strong>`
        }
    ],

    summary: `
        <h3>🎉 Operator Mastery Achieved!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4 style="font-size: 20px;">All 7 Operator Types Mastered!</h4>
                <ul style="font-size: 15px; line-height: 1.8; margin-left: 20px; margin-top: 8px;">
                    <li>✅ <strong>Arithmetic</strong> – +  -  *  /  //  %  **</li>
                    <li>✅ <strong>Assignment</strong> – =  +=  -=  *=  /=  //=  %=  **=  :=</li>
                    <li>✅ <strong>Comparison</strong> – ==  !=  &gt;  &lt;  &gt;=  &lt;=</li>
                    <li>✅ <strong>Logical</strong> – and  or  not</li>
                    <li>✅ <strong>Membership</strong> – in  not in</li>
                    <li>✅ <strong>Identity</strong> – is  is not</li>
                    <li>✅ <strong>Bitwise</strong> – &amp;  |  ^  ~  &lt;&lt;  &gt;&gt;</li>
                    <li>✅ <strong>Precedence</strong> – know the order, use parentheses!</li>
                    <li>✅ <strong>Walrus</strong> – := assign and return in one step</li>
                    <li>✅ <strong>20 exercises</strong> – from basics to complete game engine!</li>
                </ul>
                <p style="font-size: 17px; margin-top: 14px; font-weight: bold; color: var(--success);">
                    Maya says: "Operators are the verbs of Python — they make things HAPPEN!" 🎮
                </p>
            </div>
        </div>
    `
};

console.log("✅ ULTIMATE Operators module loaded – Maya's Game Studio is open for business!");