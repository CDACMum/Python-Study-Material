// 🔀🔀🔀 PYTHON IF...ELSE – ULTIMATE COMPREHENSIVE GUIDE 🔀🔀🔀
// The most detailed, beginner-friendly guide to Python Conditionals!
// Featuring: Maya's Game Logic, 6 Sections, Flowcharts, 20 Exercises!

var ifelse = {
    title: "Python If...Else – Complete Mastery",
    description: "Master Python Conditionals with Maya's Game Logic!",
    breadcrumb: ["Control Flow", "If...Else"],

    sections: [

        // ─── SECTION 1: INTRO ─────────────────────────────────────
        {
            id: "ifelse-story-intro",
            title: "🎮 Maya's Game Logic – Introduction to Conditionals",
            content: `
                <h3>🎮 Maya's Game Logic – Why We Need Conditionals!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎮</div>
                        <h4 class="beginner-tip-title">Meet Maya – Building a Text Adventure Game!</h4>
                    </div>
                    <p style="font-size:18px;line-height:1.9;color:var(--text-primary);">
                        Maya is a 17-year-old game developer building a text adventure game in Python.
                        She quickly realized: games need to make DECISIONS based on player choices!
                    </p>
                    <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# ❌ Maya's first (terrible) attempt:
player_health = 50
# How do I check if player is alive or dead?
# How do I give different outcomes based on choices?
# Code that ALWAYS runs the same way is boring! 😱</pre>
                    <p style="font-size:17px;line-height:1.9;color:var(--text-primary);margin-top:10px;">
                        <strong>The solution: if...else statements!</strong> Your code can now make
                        decisions, just like humans do every day!
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🔀 What Is a Conditional? — Visual Anatomy</h4>
                    <svg viewBox="0 0 900 520" style="max-width:100%;height:auto;">
                        <rect width="900" height="520" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">Python Conditional Flow – Complete Anatomy</text>
                        
                        <!-- Flowchart -->
                        <rect x="350" y="60" width="200" height="60" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="450" y="95" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">Start: player_health = 50</text>
                        
                        <!-- Arrow down -->
                        <line x1="450" y1="120" x2="450" y2="150" stroke="#818cf8" stroke-width="3" marker-end="url(#arrowblue)"/>
                        
                        <!-- Diamond decision -->
                        <path d="M 450 150 L 550 200 L 450 250 L 350 200 Z" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/>
                        <text x="450" y="200" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">player_health</text>
                        <text x="450" y="218" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">&gt; 0?</text>
                        
                        <!-- True path -->
                        <line x1="550" y1="200" x2="650" y2="200" stroke="#10b981" stroke-width="3" marker-end="url(#arrowgreen)"/>
                        <text x="590" y="195" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">True</text>
                        
                        <rect x="650" y="170" width="180" height="60" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="740" y="195" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">print("Player</text>
                        <text x="740" y="213" text-anchor="middle" fill="#10b981" font-size="13" font-weight="bold">is alive!")</text>
                        
                        <!-- False path -->
                        <line x1="350" y1="200" x2="250" y2="200" stroke="#ef4444" stroke-width="3" marker-end="url(#arrowred)"/>
                        <text x="310" y="195" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">False</text>
                        
                        <rect x="70" y="170" width="180" height="60" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="8"/>
                        <text x="160" y="195" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">print("Game</text>
                        <text x="160" y="213" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">Over!")</text>
                        
                        <!-- Merge -->
                        <line x1="160" y1="230" x2="160" y2="300" stroke="#818cf8" stroke-width="3"/>
                        <line x1="740" y1="230" x2="740" y2="300" stroke="#818cf8" stroke-width="3"/>
                        <line x1="160" y1="300" x2="740" y2="300" stroke="#818cf8" stroke-width="3"/>
                        <line x1="450" y1="300" x2="450" y2="330" stroke="#818cf8" stroke-width="3" marker-end="url(#arrowblue)"/>
                        
                        <rect x="350" y="330" width="200" height="60" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="10"/>
                        <text x="450" y="365" text-anchor="middle" fill="#818cf8" font-size="15" font-weight="bold">End: Continue game</text>
                        
                        <!-- Key properties -->
                        <rect x="50" y="410" width="800" height="95" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="438" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">3 Key Properties of Python Conditionals</text>
                        
                        <text x="80" y="465" fill="#10b981" font-size="13" font-weight="bold">✅ Decision Making:</text>
                        <text x="80" y="483" fill="#e2e8f0" font-size="12">Code runs different paths based on True/False</text>
                        
                        <text x="350" y="465" fill="#3b82f6" font-size="13" font-weight="bold">✅ Boolean Logic:</text>
                        <text x="350" y="483" fill="#e2e8f0" font-size="12">Conditions evaluate to True or False</text>
                        
                        <text x="620" y="465" fill="#f59e0b" font-size="13" font-weight="bold">✅ Control Flow:</text>
                        <text x="620" y="483" fill="#e2e8f0" font-size="12">Changes the execution path</text>
                        
                        <!-- Arrow markers -->
                        <defs>
                            <marker id="arrowblue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#818cf8"/>
                            </marker>
                            <marker id="arrowgreen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#10b981"/>
                            </marker>
                            <marker id="arrowred" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#ef4444"/>
                            </marker>
                        </defs>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>How Humans vs Computers Make Decisions</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Humans make decisions all the time:
"If it's raining → take umbrella, else → leave it"
"If I'm hungry → eat food, else → keep working"
"If score >= 90 → grade A, elif score >= 80 → grade B, else → grade C"

# Python conditionals work EXACTLY the same way!
if condition:
    # This code runs ONLY if condition is True
else:
    # This code runs ONLY if condition is False

# The computer checks the condition, gets True or False,
# then picks which code block to execute!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# MAYA'S GAME LOGIC – IF...ELSE INTRODUCTION

print("=" * 65)
print("🎮 MAYA'S TEXT ADVENTURE GAME")
print("=" * 65)
print()

# Game variables
player_health = 75
player_gold = 50
has_key = True

# Basic if statement
print("BASIC IF:")
if player_health > 0:
    print("  ✅ Player is alive!")
print()

# if...else
print("IF...ELSE:")
if player_gold >= 100:
    print("  💰 You're rich! Can buy legendary sword!")
else:
    print("  💸 Not enough gold. Keep questing!")
print()

# if...elif...else (multiple conditions)
print("IF...ELIF...ELSE:")
if player_health >= 80:
    print("  💚 Health: Excellent!")
elif player_health >= 50:
    print("  💛 Health: Good")
elif player_health >= 20:
    print("  🧡 Health: Low - Find a potion!")
else:
    print("  ❤️ Health: Critical - Run away!")
print()

# Checking boolean
print("BOOLEAN CHECK:")
if has_key:
    print("  🗝️ You have the key! Can unlock the door!")
else:
    print("  🚪 Door is locked. Find the key!")
print()

# Key insight
print("KEY INSIGHT:")
print("  Conditionals let your program make CHOICES")
print("  Just like you choose what to do based on situations!")
print("  if → check condition")
print("  elif → check another condition (optional)")
print("  else → fallback when nothing else is True (optional)")`,
                explanation: `🎮 <strong>Conditionals Introduction Complete!</strong><br><br>

<strong>What Is a Conditional?</strong><br>
• Code that runs ONLY if a condition is True<br>
• Creates different "paths" your program can take<br>
• Essential for making programs interactive!<br><br>

<strong>Syntax:</strong><br>
• <code>if condition:</code> — must end with :<br>
• Indent the code block (4 spaces)<br>
• <code>elif</code> and <code>else</code> are optional<br><br>

<strong>Maya's Insight:</strong><br>
"Without if...else, games would be boring!" 🎮`
            }
        },

        // ─── SECTION 2: IF, ELIF, ELSE SYNTAX ────────────────────
        {
            id: "if-elif-else-syntax",
            title: "📝 if, elif, else – Complete Syntax Guide",
            content: `
                <h3>📝 if, elif, else – Every Variation Explained</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Python gives you 3 keywords for conditionals: <strong>if</strong>, <strong>elif</strong>, 
                    and <strong>else</strong>. You can use them alone or combine them!
                </p>

                <div class="visual-container">
                    <h4>📝 All Conditional Patterns</h4>
                    <svg viewBox="0 0 900 680" style="max-width:100%;height:auto;">
                        <rect width="900" height="680" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">6 Conditional Patterns in Python</text>

                        <!-- Pattern 1: Just if -->
                        <rect x="50" y="55" width="380" height="120" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="240" y="83" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">1. Just if (No else)</text>
                        <text x="70" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">if score &gt;= 90:</text>
                        <text x="70" y="128" fill="#e2e8f0" font-size="13" font-family="monospace">    print("A grade!")</text>
                        <text x="70" y="146" fill="#e2e8f0" font-size="13" font-family="monospace"># If False, nothing happens</text>
                        <text x="70" y="164" fill="#94a3b8" font-size="12">Use: Optional action</text>

                        <!-- Pattern 2: if...else -->
                        <rect x="470" y="55" width="380" height="120" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="660" y="83" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">2. if...else (Two paths)</text>
                        <text x="490" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">if age &gt;= 18:</text>
                        <text x="490" y="128" fill="#e2e8f0" font-size="13" font-family="monospace">    print("Adult")</text>
                        <text x="490" y="146" fill="#e2e8f0" font-size="13" font-family="monospace">else:</text>
                        <text x="490" y="164" fill="#e2e8f0" font-size="13" font-family="monospace">    print("Minor")</text>

                        <!-- Pattern 3: if...elif...else -->
                        <rect x="50" y="190" width="800" height="138" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="450" y="218" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">3. if...elif...else (Multiple conditions)</text>
                        <text x="70" y="245" fill="#e2e8f0" font-size="13" font-family="monospace">if score &gt;= 90:     print("A")</text>
                        <text x="70" y="263" fill="#e2e8f0" font-size="13" font-family="monospace">elif score &gt;= 80:   print("B")</text>
                        <text x="70" y="281" fill="#e2e8f0" font-size="13" font-family="monospace">elif score &gt;= 70:   print("C")</text>
                        <text x="70" y="299" fill="#e2e8f0" font-size="13" font-family="monospace">else:              print("F")</text>
                        <text x="70" y="317" fill="#94a3b8" font-size="12">Checks from top to bottom. STOPS at first True!</text>

                        <!-- Pattern 4: Multiple if (independent) -->
                        <rect x="50" y="343" width="380" height="138" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="240" y="371" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">4. Multiple if (Independent)</text>
                        <text x="70" y="398" fill="#e2e8f0" font-size="13" font-family="monospace">if has_sword:</text>
                        <text x="70" y="416" fill="#e2e8f0" font-size="13" font-family="monospace">    attack += 10</text>
                        <text x="70" y="434" fill="#e2e8f0" font-size="13" font-family="monospace">if has_shield:</text>
                        <text x="70" y="452" fill="#e2e8f0" font-size="13" font-family="monospace">    defense += 5</text>
                        <text x="70" y="470" fill="#94a3b8" font-size="12">Both can run! (not elif)</text>

                        <!-- Pattern 5: Nested if -->
                        <rect x="470" y="343" width="380" height="138" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="660" y="371" text-anchor="middle" fill="#8b5cf6" font-size="15" font-weight="bold">5. Nested if (if inside if)</text>
                        <text x="490" y="398" fill="#e2e8f0" font-size="13" font-family="monospace">if is_alive:</text>
                        <text x="490" y="416" fill="#e2e8f0" font-size="13" font-family="monospace">    if health &gt; 50:</text>
                        <text x="490" y="434" fill="#e2e8f0" font-size="13" font-family="monospace">        print("Strong!")</text>
                        <text x="490" y="452" fill="#e2e8f0" font-size="13" font-family="monospace">    else:</text>
                        <text x="490" y="470" fill="#e2e8f0" font-size="13" font-family="monospace">        print("Weak")</text>

                        <!-- Pattern 6: Ternary (one-liner) -->
                        <rect x="50" y="496" width="800" height="85" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="450" y="524" text-anchor="middle" fill="#06b6d4" font-size="15" font-weight="bold">6. Ternary Operator (One-liner if...else)</text>
                        <text x="70" y="551" fill="#e2e8f0" font-size="13" font-family="monospace">status = "Alive" if health &gt; 0 else "Dead"</text>
                        <text x="70" y="569" fill="#94a3b8" font-size="12">Syntax: value_if_true IF condition ELSE value_if_false</text>

                        <!-- Critical rules -->
                        <rect x="50" y="596" width="800" height="70" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="450" y="624" text-anchor="middle" fill="#ef4444" font-size="15" font-weight="bold">⚠️ CRITICAL RULES</text>
                        <text x="70" y="645" fill="#e2e8f0" font-size="12">1. Must end with colon (:)  2. Must indent (4 spaces)  3. elif comes AFTER if</text>
                        <text x="70" y="660" fill="#e2e8f0" font-size="12">4. else is always LAST  5. Only ONE else allowed  6. elif checks ONLY if previous was False</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Critical: if vs elif — When Does Code Run?</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
score = 95

# ❌ WRONG - Multiple if (all check independently!)
if score >= 90:
    print("A")     # ✅ Runs (95 >= 90)
if score >= 80:
    print("B")     # ✅ ALSO runs! (95 >= 80) — MISTAKE!
if score >= 70:
    print("C")     # ✅ ALSO runs! (95 >= 70) — MISTAKE!
# Output: A B C (printed 3 times!) 😱

# ✅ CORRECT - if...elif (stops at first True)
if score >= 90:
    print("A")     # ✅ Runs (95 >= 90)
elif score >= 80:
    print("B")     # ❌ SKIPPED (already found True above)
elif score >= 70:
    print("C")     # ❌ SKIPPED
# Output: A (correct!) ✅

# KEY RULE: elif only checks if ALL previous conditions were False!</pre>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        🔍 How Python Evaluates Conditionals (Step-by-Step)
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Check the if Condition</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
health = 75

if health > 50:   # Python checks: 75 > 50 → True
    print("Strong!")  # This runs!
# Since if was True, elif and else are SKIPPED entirely</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">If False, Check elif</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
health = 30

if health > 50:       # 30 > 50 → False, skip this block
    print("Strong!")
elif health > 20:     # NOW check: 30 > 20 → True!
    print("Weak")     # This runs!
# Once an elif is True, rest are skipped</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">If All False, Run else</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
health = 0

if health > 50:       # False
    print("Strong!")
elif health > 20:     # False
    print("Weak")
else:                 # All above were False → this runs!
    print("Dead!")    # Fallback!</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# IF, ELIF, ELSE – ALL PATTERNS DEMONSTRATED

print("=" * 65)
print("📝 ALL CONDITIONAL PATTERNS")
print("=" * 65)
print()

score = 85
age = 20
has_key = True
has_sword = True
has_shield = False

# Pattern 1: Just if (optional action)
print("1. JUST IF:")
if score >= 90:
    print("   Bonus points!")
print("   (Nothing printed if score < 90)")
print()

# Pattern 2: if...else (two paths)
print("2. IF...ELSE:")
if age >= 18:
    print("   You can vote!")
else:
    print("   Too young to vote")
print()

# Pattern 3: if...elif...else (multiple conditions)
print("3. IF...ELIF...ELSE:")
if score >= 90:
    print("   Grade: A")
elif score >= 80:
    print("   Grade: B")  # This runs!
elif score >= 70:
    print("   Grade: C")
else:
    print("   Grade: F")
print()

# Pattern 4: Multiple if (independent checks)
print("4. MULTIPLE IF (INDEPENDENT):")
attack = 10
defense = 5
if has_sword:
    attack += 10
    print(f"   Sword equipped! Attack: \${attack}")
if has_shield:
    defense += 5
    print(f"   Shield equipped! Defense: \${defense}")
print(f"   Final stats - Attack: \${attack}, Defense: \${defense}")
print()

# Pattern 5: Nested if
print("5. NESTED IF:")
if age >= 18:
    print("   Adult detected!")
    if score >= 90:
        print("   → Adult with excellent score!")
    else:
        print("   → Adult with average score")
else:
    print("   Minor")
print()

# Pattern 6: Ternary operator
print("6. TERNARY (ONE-LINER):")
status = "Has Key" if has_key else "No Key"
print(f"   Key status: \${status}")

age_category = "Adult" if age >= 18 else "Minor"
print(f"   Age category: \${age_category}")`,
                explanation: `📝 <strong>All Conditional Patterns Mastered!</strong><br><br>

<strong>6 Patterns:</strong><br>
• Just <code>if</code> — optional action<br>
• <code>if...else</code> — two paths<br>
• <code>if...elif...else</code> — multiple paths<br>
• Multiple <code>if</code> — independent checks<br>
• Nested <code>if</code> — if inside if<br>
• Ternary — one-liner if...else<br><br>

<strong>Key Rule:</strong><br>
<code>elif</code> only checks if previous was False!<br><br>

<strong>Maya's Tip:</strong><br>
"Use elif for grades, multiple if for equipment!" 🎮`
            }
        },

        // ─── SECTION 3: COMPARISON & LOGICAL OPERATORS ───────────
        {
            id: "comparison-logical-operators",
            title: "⚖️ Comparison & Logical Operators",
            content: `
                <h3>⚖️ Comparison & Logical Operators – Building Conditions</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Conditions need to evaluate to True or False. Python gives you powerful
                    comparison operators (<code>==</code>, <code>!=</code>, <code>&lt;</code>, etc.) 
                    and logical operators (<code>and</code>, <code>or</code>, <code>not</code>) to build complex conditions!
                </p>

                <div class="visual-container">
                    <h4>⚖️ All Comparison & Logical Operators</h4>
                    <svg viewBox="0 0 900 720" style="max-width:100%;height:auto;">
                        <rect width="900" height="720" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Python Comparison &amp; Logical Operators</text>

                        <!-- Comparison Operators -->
                        <rect x="50" y="55" width="800" height="280" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="450" y="83" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">Comparison Operators (Compare Values)</text>
                        
                        <text x="80" y="110" fill="#f59e0b" font-size="14" font-weight="bold">==</text>
                        <text x="150" y="110" fill="#e2e8f0" font-size="13">Equal to</text>
                        <text x="350" y="110" fill="#94a3b8" font-size="12" font-family="monospace">5 == 5 → True, 5 == 3 → False</text>

                        <text x="80" y="135" fill="#f59e0b" font-size="14" font-weight="bold">!=</text>
                        <text x="150" y="135" fill="#e2e8f0" font-size="13">Not equal to</text>
                        <text x="350" y="135" fill="#94a3b8" font-size="12" font-family="monospace">5 != 3 → True, 5 != 5 → False</text>

                        <text x="80" y="160" fill="#f59e0b" font-size="14" font-weight="bold">&gt;</text>
                        <text x="150" y="160" fill="#e2e8f0" font-size="13">Greater than</text>
                        <text x="350" y="160" fill="#94a3b8" font-size="12" font-family="monospace">5 &gt; 3 → True, 3 &gt; 5 → False</text>

                        <text x="80" y="185" fill="#f59e0b" font-size="14" font-weight="bold">&lt;</text>
                        <text x="150" y="185" fill="#e2e8f0" font-size="13">Less than</text>
                        <text x="350" y="185" fill="#94a3b8" font-size="12" font-family="monospace">3 &lt; 5 → True, 5 &lt; 3 → False</text>

                        <text x="80" y="210" fill="#f59e0b" font-size="14" font-weight="bold">&gt;=</text>
                        <text x="150" y="210" fill="#e2e8f0" font-size="13">Greater than or equal</text>
                        <text x="350" y="210" fill="#94a3b8" font-size="12" font-family="monospace">5 &gt;= 5 → True, 5 &gt;= 3 → True</text>

                        <text x="80" y="235" fill="#f59e0b" font-size="14" font-weight="bold">&lt;=</text>
                        <text x="150" y="235" fill="#e2e8f0" font-size="13">Less than or equal</text>
                        <text x="350" y="235" fill="#94a3b8" font-size="12" font-family="monospace">3 &lt;= 5 → True, 3 &lt;= 3 → True</text>

                        <text x="80" y="260" fill="#f59e0b" font-size="14" font-weight="bold">in</text>
                        <text x="150" y="260" fill="#e2e8f0" font-size="13">Membership test</text>
                        <text x="350" y="260" fill="#94a3b8" font-size="12" font-family="monospace">"a" in "cat" → True, "x" in "cat" → False</text>

                        <text x="80" y="285" fill="#f59e0b" font-size="14" font-weight="bold">is</text>
                        <text x="150" y="285" fill="#e2e8f0" font-size="13">Identity (same object)</text>
                        <text x="350" y="285" fill="#94a3b8" font-size="12" font-family="monospace">x is None → True if x is None</text>

                        <text x="80" y="315" fill="#ef4444" font-size="13" font-weight="bold">⚠️ Common Mistake:</text>
                        <text x="250" y="315" fill="#ef4444" font-size="12">Use == for comparison, not = (assignment!)</text>

                        <!-- Logical Operators -->
                        <rect x="50" y="350" width="800" height="230" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="450" y="378" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">Logical Operators (Combine Conditions)</text>
                        
                        <text x="80" y="405" fill="#f59e0b" font-size="14" font-weight="bold">and</text>
                        <text x="150" y="405" fill="#e2e8f0" font-size="13">Both must be True</text>
                        <text x="350" y="405" fill="#94a3b8" font-size="12" font-family="monospace">True and True → True</text>
                        <text x="350" y="421" fill="#94a3b8" font-size="12" font-family="monospace">True and False → False</text>

                        <text x="80" y="450" fill="#f59e0b" font-size="14" font-weight="bold">or</text>
                        <text x="150" y="450" fill="#e2e8f0" font-size="13">At least one must be True</text>
                        <text x="350" y="450" fill="#94a3b8" font-size="12" font-family="monospace">True or False → True</text>
                        <text x="350" y="466" fill="#94a3b8" font-size="12" font-family="monospace">False or False → False</text>

                        <text x="80" y="495" fill="#f59e0b" font-size="14" font-weight="bold">not</text>
                        <text x="150" y="495" fill="#e2e8f0" font-size="13">Flips True ↔ False</text>
                        <text x="350" y="495" fill="#94a3b8" font-size="12" font-family="monospace">not True → False</text>
                        <text x="350" y="511" fill="#94a3b8" font-size="12" font-family="monospace">not False → True</text>

                        <!-- Truth table -->
                        <rect x="80" y="530" width="740" height="40" fill="#0f172a" stroke="#818cf8" stroke-width="2" rx="6"/>
                        <text x="450" y="555" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="bold">Truth Table: and requires BOTH, or requires ONE, not flips</text>

                        <!-- Chaining -->
                        <rect x="50" y="595" width="800" height="110" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="450" y="623" text-anchor="middle" fill="#ec4899" font-size="18" font-weight="bold">Combining Multiple Conditions</text>
                        <text x="80" y="650" fill="#e2e8f0" font-size="13" font-family="monospace">if age &gt;= 18 and has_license:        # Both must be True</text>
                        <text x="80" y="668" fill="#e2e8f0" font-size="13" font-family="monospace">if score &lt; 50 or attendance &lt; 80:  # At least one True</text>
                        <text x="80" y="686" fill="#e2e8f0" font-size="13" font-family="monospace">if not is_game_over:                # Flip the boolean</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Short-Circuit Evaluation – Python's Optimization</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Python is SMART! It doesn't check everything if it doesn't need to.

# AND short-circuit:
if False and expensive_function():
    # Python sees False AND ...
    # Since AND requires BOTH to be True,
    # and the first is already False,
    # expensive_function() NEVER runs! ⚡

# OR short-circuit:
if True or expensive_function():
    # Python sees True OR ...
    # Since OR only needs ONE to be True,
    # and the first is already True,
    # expensive_function() NEVER runs! ⚡

# This saves processing time!</pre>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Critical: = vs == vs is — Don't Mix Them Up!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# = is ASSIGNMENT (store a value)
x = 5   # Set x to 5

# == is COMPARISON (check if equal)
if x == 5:   # Check if x equals 5
    print("x is 5!")

# is checks if SAME OBJECT (identity)
a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)  # True (same values)
print(a is b)  # False (different objects in memory!)
print(a is c)  # True (same object!)

# For None, always use "is":
if value is None:   # ✅ Correct
if value == None:   # ❌ Works but not Pythonic</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# COMPARISON & LOGICAL OPERATORS – MAYA'S GAME CONDITIONS

print("=" * 65)
print("⚖️ COMPARISON & LOGICAL OPERATORS")
print("=" * 65)
print()

player_level = 15
player_health = 80
player_gold = 150
has_sword = True
has_shield = False
is_game_over = False

# Comparison operators
print("COMPARISON OPERATORS:")
print(f"  level >= 10: \${player_level >= 10}")
print(f"  health < 50: \${player_health < 50}")
print(f"  gold == 150: \${player_gold == 150}")
print(f"  gold != 100: \${player_gold != 100}")
print()

# Logical AND
print("LOGICAL AND (both must be True):")
can_buy_armor = player_gold >= 100 and player_level >= 10
print(f"  Can buy armor? \${can_buy_armor}")
print(f"  (gold >= 100: \${player_gold >= 100}, level >= 10: \${player_level >= 10})")
print()

# Logical OR
print("LOGICAL OR (at least one True):")
needs_healing = player_health < 50 or player_health < 100
print(f"  Needs healing? \${needs_healing}")
print(f"  (health < 50: \${player_health < 50}, health < 100: \${player_health < 100})")
print()

# Logical NOT
print("LOGICAL NOT (flip):")
can_play = not is_game_over
print(f"  Can play? \${can_play}")
print(f"  (is_game_over: \${is_game_over}, flipped: \${not is_game_over})")
print()

# Complex conditions
print("COMPLEX CONDITIONS:")
can_enter_dungeon = (player_level >= 10 and player_health > 50) or has_sword
print(f"  Can enter dungeon? \${can_enter_dungeon}")
print(f"  Logic: (level>=10 AND health>50) OR has_sword")
print()

# Membership
inventory = ["sword", "shield", "potion"]
print("MEMBERSHIP:")
print(f"  'sword' in inventory: {'sword' in inventory}")
print(f"  'armor' in inventory: {'armor' in inventory}")
print()

# Chaining comparisons
age = 25
print("CHAINING COMPARISONS:")
is_adult = 18 <= age < 65
print(f"  Is working age (18-64)? \${is_adult}")
print(f"  Python checks: 18 <= \${age} < 65")`,
                explanation: `⚖️ <strong>Operators Mastered!</strong><br><br>

<strong>Comparison Operators:</strong><br>
<code>== != &gt; &lt; &gt;= &lt;= in is</code><br><br>

<strong>Logical Operators:</strong><br>
• <code>and</code> — both must be True<br>
• <code>or</code> — at least one True<br>
• <code>not</code> — flip True ↔ False<br><br>

<strong>Key Differences:</strong><br>
• <code>=</code> assignment<br>
• <code>==</code> comparison<br>
• <code>is</code> identity<br><br>

<strong>Maya's Rule:</strong><br>
"Use <code>and</code> for requirements, <code>or</code> for alternatives!" 🎮`
            }
        },

        // ─── SECTION 4: NESTED & COMPLEX CONDITIONS ──────────────
        {
            id: "nested-complex",
            title: "🔬 Nested Conditions & Complex Logic",
            content: `
                <h3>🔬 Nested Conditions & Complex Decision Trees</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Real programs need complex decision-making! Nested conditions let you
                    check conditions INSIDE other conditions, creating decision trees.
                </p>

                <div class="visual-container">
                    <h4>🔬 Nested Conditional Flowchart</h4>
                    <svg viewBox="0 0 900 580" style="max-width:100%;height:auto;">
                        <rect width="900" height="580" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Nested Conditions – Decision Tree</text>
                        
                        <!-- Level 1 -->
                        <rect x="350" y="55" width="200" height="50" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="450" y="85" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">Is player alive?</text>
                        
                        <line x1="450" y1="105" x2="450" y2="130" stroke="#818cf8" stroke-width="2" marker-end="url(#arrow1)"/>
                        
                        <!-- Level 2A - Dead path -->
                        <path d="M 250 130 L 150 170 L 250 210 L 350 170 Z" fill="#1e293b" stroke="#ef4444" stroke-width="3"/>
                        <text x="250" y="175" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">Alive?</text>
                        
                        <line x1="350" y1="170" x2="450" y2="170" stroke="#818cf8" stroke-width="2"/>
                        <line x1="450" y1="105" x2="450" y2="170" stroke="#818cf8" stroke-width="2"/>
                        
                        <line x1="250" y1="210" x2="250" y2="240" stroke="#ef4444" stroke-width="2" marker-end="url(#arrow1)"/>
                        <text x="260" y="230" fill="#ef4444" font-size="11">No</text>
                        
                        <rect x="180" y="240" width="140" height="50" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="250" y="270" text-anchor="middle" fill="#ef4444" font-size="12">Game Over</text>
                        
                        <!-- Level 2B - Alive path -->
                        <path d="M 650 130 L 550 170 L 650 210 L 750 170 Z" fill="#1e293b" stroke="#10b981" stroke-width="3"/>
                        <text x="650" y="165" text-anchor="middle" fill="#10b981" font-size="12" font-weight="bold">Health</text>
                        <text x="650" y="180" text-anchor="middle" fill="#10b981" font-size="12" font-weight="bold">&gt; 50?</text>
                        
                        <line x1="450" y1="170" x2="550" y2="170" stroke="#10b981" stroke-width="2"/>
                        <text x="490" y="165" fill="#10b981" font-size="11">Yes</text>
                        
                        <!-- Level 3A - High health -->
                        <line x1="750" y1="170" x2="820" y2="170" stroke="#10b981" stroke-width="2" marker-end="url(#arrow1)"/>
                        <text x="775" y="165" fill="#10b981" font-size="11">Yes</text>
                        
                        <rect x="820" y="145" width="60" height="50" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="850" y="165" text-anchor="middle" fill="#10b981" font-size="11">Can</text>
                        <text x="850" y="180" text-anchor="middle" fill="#10b981" font-size="11">Fight</text>
                        
                        <!-- Level 3B - Low health -->
                        <line x1="650" y1="210" x2="650" y2="270" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrow1)"/>
                        <text x="660" y="245" fill="#f59e0b" font-size="11">No</text>
                        
                        <!-- Level 4 - Has potion? -->
                        <path d="M 720 270 L 650 305 L 580 270 L 650 235 Z" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
                        <text x="650" y="300" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="bold">Potion?</text>
                        
                        <line x1="580" y1="270" x2="520" y2="270" stroke="#10b981" stroke-width="2" marker-end="url(#arrow1)"/>
                        <text x="540" y="265" fill="#10b981" font-size="10">Yes</text>
                        
                        <rect x="420" y="250" width="100" height="40" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="470" y="275" text-anchor="middle" fill="#10b981" font-size="10">Use Potion</text>
                        
                        <line x1="720" y1="270" x2="780" y2="270" stroke="#ef4444" stroke-width="2" marker-end="url(#arrow1)"/>
                        <text x="740" y="265" fill="#ef4444" font-size="10">No</text>
                        
                        <rect x="780" y="250" width="100" height="40" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="6"/>
                        <text x="830" y="275" text-anchor="middle" fill="#ef4444" font-size="10">Run Away</text>
                        
                        <!-- Code representation -->
                        <rect x="50" y="330" width="800" height="230" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="358" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">Python Code for This Decision Tree</text>
                        
                        <text x="80" y="385" fill="#10b981" font-size="13" font-family="monospace">if is_alive:</text>
                        <text x="110" y="403" fill="#e2e8f0" font-size="13" font-family="monospace">if health &gt; 50:</text>
                        <text x="140" y="421" fill="#10b981" font-size="13" font-family="monospace">print("Can fight!")</text>
                        <text x="110" y="439" fill="#e2e8f0" font-size="13" font-family="monospace">else:</text>
                        <text x="140" y="457" fill="#e2e8f0" font-size="13" font-family="monospace">if has_potion:</text>
                        <text x="170" y="475" fill="#10b981" font-size="13" font-family="monospace">print("Use potion!")</text>
                        <text x="140" y="493" fill="#e2e8f0" font-size="13" font-family="monospace">else:</text>
                        <text x="170" y="511" fill="#ef4444" font-size="13" font-family="monospace">print("Run away!")</text>
                        <text x="80" y="529" fill="#e2e8f0" font-size="13" font-family="monospace">else:</text>
                        <text x="110" y="547" fill="#ef4444" font-size="13" font-family="monospace">print("Game Over")</text>
                        
                        <defs>
                            <marker id="arrow1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                                <polygon points="0 0, 8 3, 0 6" fill="#818cf8"/>
                            </marker>
                        </defs>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        🎯 Best Practices for Complex Conditions
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Avoid Deep Nesting (Max 2-3 Levels)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# ❌ BAD - Too deeply nested (hard to read!)
if is_alive:
    if has_weapon:
        if enemy_nearby:
            if health > 50:
                if stamina > 20:
                    attack()  # 5 levels deep! 😱

# ✅ GOOD - Flatten with early returns or combined conditions
if not is_alive:
    return

if health > 50 and stamina > 20 and has_weapon and enemy_nearby:
    attack()  # Much clearer!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Use Guard Clauses (Check Bad Cases First)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# ❌ Nested approach
if is_alive:
    if health > 0:
        if has_key:
            unlock_door()

# ✅ Guard clause approach (better!)
if not is_alive:
    return
if health <= 0:
    return
if not has_key:
    return
    
unlock_door()  # Only runs if all guards passed!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Extract Complex Conditions to Variables</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# ❌ Hard to read
if (age >= 18 and has_license and car_available) or (is_emergency and knows_driving):
    drive()

# ✅ Much clearer!
can_drive_legally = age >= 18 and has_license and car_available
can_drive_emergency = is_emergency and knows_driving

if can_drive_legally or can_drive_emergency:
    drive()</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common Pitfalls – Truthy vs Falsy Values</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# Python treats some values as "falsy" (like False)
# Falsy: False, None, 0, 0.0, "", [], {}, ()

gold = 0
if gold:  # 0 is falsy!
    print("Has gold")  # DOESN'T print!

# Be explicit if checking for None vs 0:
value = 0
if value:              # False (0 is falsy)
if value is not None:  # True (0 is not None!)
if value != 0:         # False (0 == 0)

# Checking empty lists:
items = []
if items:       # False (empty list is falsy)
if len(items):  # Also False (len=0 is falsy)
if items != []: # More explicit!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# NESTED CONDITIONS – MAYA'S COMBAT SYSTEM

print("=" * 65)
print("🔬 MAYA'S COMBAT SYSTEM (NESTED LOGIC)")
print("=" * 65)
print()

# Game state
is_alive = True
health = 35
has_weapon = True
has_potion = True
has_shield = False
enemy_nearby = True
boss_fight = False

print("PLAYER STATUS:")
print(f"  Alive: \${is_alive}, Health: \${health}")
print(f"  Weapon: \${has_weapon}, Potion: \${has_potion}, Shield: \${has_shield}")
print(f"  Enemy nearby: \${enemy_nearby}, Boss fight: \${boss_fight}")
print()

# Complex nested decision tree
print("DECISION TREE:")

if not is_alive:
    print("  → Game Over")
else:
    print("  → Player is alive")
    
    if health > 70:
        print("     → Health is high")
        if enemy_nearby:
            if boss_fight:
                print("        → BOSS FIGHT! Use all skills!")
            else:
                print("        → Regular combat")
        else:
            print("        → Explore safely")
    
    elif health > 30:
        print("     → Health is medium")
        if has_weapon:
            print("        → Can fight with caution")
        else:
            print("        → Avoid combat, find weapon")
    
    else:
        print("     → Health is LOW!")
        if has_potion:
            print("        → Use potion immediately!")
            health += 30
            print(f"        → Health restored to \${health}")
        else:
            if has_shield:
                print("        → Retreat with shield")
            else:
                print("        → RUN AWAY!")

print()

# Better approach: Guard clauses
print("GUARD CLAUSE APPROACH:")
if not is_alive:
    print("  Game Over")
elif health <= 20 and not has_potion:
    print("  Critical! Must flee!")
elif health > 70 and has_weapon:
    print("  Ready for combat!")
else:
    print("  Proceed with caution")`,
                explanation: `🔬 <strong>Nested Conditions Mastered!</strong><br><br>

<strong>Best Practices:</strong><br>
• Max 2-3 nesting levels<br>
• Use guard clauses for validation<br>
• Extract complex conditions to variables<br>
• Flatten with early returns<br><br>

<strong>Remember:</strong><br>
• <code>0, "", [], None</code> are falsy<br>
• Use <code>is None</code> to check None<br>
• Be explicit when needed<br><br>

<strong>Maya's Rule:</strong><br>
"If you can't read it easily, refactor it!" 🎮`
            }
        },

        // ─── SECTION 5: TERNARY & ADVANCED PATTERNS ──────────────
        {
            id: "ternary-advanced",
            title: "⚡ Ternary Operator & Advanced Patterns",
            content: `
                <h3>⚡ Ternary Operator & Advanced Conditional Patterns</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    The ternary operator lets you write if...else in ONE LINE! Plus,
                    learn advanced patterns like dictionary dispatch and conditional expressions.
                </p>

                <div class="visual-container">
                    <h4>⚡ Ternary Operator Anatomy</h4>
                    <svg viewBox="0 0 900 420" style="max-width:100%;height:auto;">
                        <rect width="900" height="420" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Ternary Operator – One-Line if...else</text>
                        
                        <!-- Syntax breakdown -->
                        <rect x="50" y="60" width="800" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="450" y="95" text-anchor="middle" fill="#10b981" font-size="18" font-family="monospace">result = value_if_true   if   condition   else   value_if_false</text>
                        
                        <text x="180" y="125" text-anchor="middle" fill="#f59e0b" font-size="13">↑</text>
                        <text x="180" y="142" text-anchor="middle" fill="#f59e0b" font-size="12">Return this</text>
                        <text x="180" y="157" text-anchor="middle" fill="#f59e0b" font-size="12">if True</text>
                        
                        <text x="450" y="125" text-anchor="middle" fill="#3b82f6" font-size="13">↑</text>
                        <text x="450" y="142" text-anchor="middle" fill="#3b82f6" font-size="12">Condition</text>
                        
                        <text x="720" y="125" text-anchor="middle" fill="#ec4899" font-size="13">↑</text>
                        <text x="720" y="142" text-anchor="middle" fill="#ec4899" font-size="12">Return this</text>
                        <text x="720" y="157" text-anchor="middle" fill="#ec4899" font-size="12">if False</text>
                        
                        <!-- Examples -->
                        <rect x="50" y="180" width="800" height="220" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="208" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">Common Ternary Patterns</text>
                        
                        <text x="80" y="235" fill="#f59e0b" font-size="13" font-weight="bold">Simple value selection:</text>
                        <text x="80" y="253" fill="#e2e8f0" font-size="12" font-family="monospace">status = "Pass" if score &gt;= 50 else "Fail"</text>
                        
                        <text x="80" y="278" fill="#f59e0b" font-size="13" font-weight="bold">Default values:</text>
                        <text x="80" y="296" fill="#e2e8f0" font-size="12" font-family="monospace">name = user_input if user_input else "Guest"</text>
                        
                        <text x="80" y="321" fill="#f59e0b" font-size="13" font-weight="bold">Min/Max logic:</text>
                        <text x="80" y="339" fill="#e2e8f0" font-size="12" font-family="monospace">health = 100 if health &gt; 100 else health  # Cap at 100</text>
                        
                        <text x="80" y="364" fill="#f59e0b" font-size="13" font-weight="bold">Nested ternary (be careful!):</text>
                        <text x="80" y="382" fill="#e2e8f0" font-size="12" font-family="monospace">grade = "A" if score&gt;=90 else "B" if score&gt;=80 else "C"</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Dictionary Dispatch – Alternative to if...elif</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Instead of long if...elif chains for dispatch:

# ❌ Traditional way (verbose)
action = "attack"
if action == "attack":
    result = player_attack()
elif action == "defend":
    result = player_defend()
elif action == "heal":
    result = player_heal()
else:
    result = "Invalid action"

# ✅ Dictionary dispatch (cleaner!)
actions = {
    "attack": player_attack,
    "defend": player_defend,
    "heal": player_heal
}
result = actions.get(action, lambda: "Invalid")()

# Even better for values:
damage_types = {
    "fire": 10,
    "ice": 8,
    "lightning": 12
}
damage = damage_types.get(spell_type, 5)  # Default 5</pre>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        🎯 Advanced Conditional Patterns
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Conditional List Comprehension</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Filter with if
even_nums = [x for x in range(10) if x % 2 == 0]
# [0, 2, 4, 6, 8]

# Transform with ternary
labels = ["Even" if x % 2 == 0 else "Odd" for x in range(5)]
# ["Even", "Odd", "Even", "Odd", "Even"]

# Both filter AND transform
scores = [85, 92, 67, 88, 95]
grades = [("Pass", s) for s in scores if s >= 70]
# [("Pass", 85), ("Pass", 92), ("Pass", 88), ("Pass", 95)]</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Walrus Operator (Assignment in Condition)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Python 3.8+ — assign AND check in one line!

# ❌ Old way (check twice)
value = get_value()
if value > 10:
    print(f"Value is \${value}")

# ✅ Walrus operator (check once!)
if (value := get_value()) > 10:
    print(f"Value is \${value}")

# Useful in while loops:
while (line := file.readline()) != "":
    process(line)</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">any() and all() for Multiple Checks</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Check if ANY condition is True
permissions = [can_read, can_write, can_execute]
if any(permissions):
    print("Has at least one permission")

# Check if ALL conditions are True
requirements = [has_key, has_map, has_potion]
if all(requirements):
    print("Ready for quest!")

# With generator expressions
numbers = [1, 2, 3, 4, 5]
if all(x > 0 for x in numbers):
    print("All positive!")</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Ternary Readability – Don't Overdo It!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# ❌ UNREADABLE - nested ternary nightmare!
result = "A" if score >= 90 else "B" if score >= 80 else "C" if score >= 70 else "D" if score >= 60 else "F"

# ✅ READABLE - use regular if...elif
if score >= 90:
    result = "A"
elif score >= 80:
    result = "B"
elif score >= 70:
    result = "C"
elif score >= 60:
    result = "D"
else:
    result = "F"

# ✅ ALSO GOOD - dictionary dispatch
grades = {90: "A", 80: "B", 70: "C", 60: "D"}
result = next((grade for cutoff, grade in sorted(grades.items(), reverse=True) 
               if score >= cutoff), "F")

# Rule: If ternary hurts readability, don't use it!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# TERNARY OPERATOR & ADVANCED PATTERNS

print("=" * 65)
print("⚡ TERNARY OPERATOR & ADVANCED PATTERNS")
print("=" * 65)
print()

# Basic ternary
score = 85
status = "Pass" if score >= 50 else "Fail"
print(f"Score: \${score}, Status: \${status}")
print()

# Multiple ternary examples
health = 45
health_status = "High" if health > 70 else "Medium" if health > 30 else "Low"
print(f"Health: \${health}, Status: \${health_status}")

age = 25
category = "Adult" if age >= 18 else "Minor"
print(f"Age: \${age}, Category: \${category}")
print()

# Dictionary dispatch pattern
print("DICTIONARY DISPATCH:")
action = "heal"

def attack_action():
    return "⚔️ Attacked enemy for 20 damage!"

def defend_action():
    return "🛡️ Defending, reduced damage by 50%"

def heal_action():
    return "💚 Healed for 30 HP!"

actions = {
    "attack": attack_action,
    "defend": defend_action,
    "heal": heal_action
}

result = actions.get(action, lambda: "Invalid action")()
print(f"  Action '{action}': {result}")
print()

# Conditional list comprehension
print("CONDITIONAL LIST COMPREHENSION:")
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
evens = [x for x in numbers if x % 2 == 0]
labels = ["Even" if x % 2 == 0 else "Odd" for x in numbers[:5]]
print(f"  Even numbers: \${evens}")
print(f"  Labels: \${labels}")
print()

# any() and all()
print("any() and all():")
scores = [85, 92, 78, 88]
print(f"  Scores: \${scores}")
print(f"  Any score >= 90? \${any(s >= 90 for s in scores)}")
print(f"  All scores >= 70? \${all(s >= 70 for s in scores)}")
print(f"  All scores >= 95? \${all(s >= 95 for s in scores)}")`,
                explanation: `⚡ <strong>Advanced Patterns Mastered!</strong><br><br>

<strong>Ternary Operator:</strong><br>
<code>result = val_true if cond else val_false</code><br><br>

<strong>Advanced Patterns:</strong><br>
• Dictionary dispatch — replace if...elif<br>
• Conditional comprehensions<br>
• <code>any()</code> and <code>all()</code> checks<br>
• Walrus operator <code>:=</code> (Python 3.8+)<br><br>

<strong>Rule:</strong><br>
Readability > cleverness!<br><br>

<strong>Maya's Wisdom:</strong><br>
"Use ternary for simple cases only!" 🎮`
            }
        },

        // ─── SECTION 6: COMMON PITFALLS & BEST PRACTICES ─────────
        {
            id: "pitfalls-best-practices",
            title: "🎯 Common Pitfalls & Best Practices",
            content: `
                <h3>🎯 Common Pitfalls & Best Practices</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Learn the most common mistakes beginners make with conditionals,
                    and the Pythonic way to write clean, maintainable decision logic!
                </p>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Top 10 Conditional Mistakes</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# 1. Using = instead of ==
if x = 5:  # ❌ SyntaxError! (assignment, not comparison)
if x == 5: # ✅ Correct

# 2. Comparing to True/False explicitly
if flag == True:   # ❌ Redundant
if flag:           # ✅ Pythonic

# 3. Redundant else after return
if condition:
    return True
else:           # ❌ Unnecessary else
    return False
# ✅ Just: return condition

# 4. Mutable default arguments
def add_item(item, lst=[]):  # ❌ lst is shared across calls!
    lst.append(item)
    return lst
# ✅ Use None: def add_item(item, lst=None): if lst is None: lst = []

# 5. Using "is" for value comparison
if x is 5:    # ❌ Checks identity, not value!
if x == 5:    # ✅ Correct for values
if x is None: # ✅ Correct for None

# 6. Not handling else case
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
# ❌ What if score < 80? grade is undefined!
# ✅ Add: else: grade = "F"

# 7. Comparing different types without care
if "10" > 5:  # ❌ Comparing str to int (Python 3 error!)
if int("10") > 5:  # ✅ Convert first

# 8. Forgetting colon :
if x > 5  # ❌ SyntaxError!
if x > 5: # ✅ Must end with :

# 9. Inconsistent indentation
if x > 5:
  print("hi")   # ❌ 2 spaces
    print("bye")  # 4 spaces - IndentationError!

# 10. Checking boolean with == True
if is_valid == True:  # ❌ Redundant
if is_valid:          # ✅ Cleaner</pre>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">✅</div>
                    <div class="box-content">
                        <h4>Pythonic Best Practices</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# 1. Use guard clauses for early exit
# ❌ Nested
if user:
    if user.is_active:
        if user.has_permission:
            do_action()

# ✅ Guard clauses
if not user:
    return
if not user.is_active:
    return
if not user.has_permission:
    return
do_action()

# 2. Combine conditions with and/or
# ❌ Nested
if age >= 18:
    if has_license:
        drive()

# ✅ Combined
if age >= 18 and has_license:
    drive()

# 3. Use 'in' for multiple comparisons
# ❌ Repetitive
if x == 1 or x == 2 or x == 3:
    
# ✅ Cleaner
if x in (1, 2, 3):

# 4. Simplify boolean return
# ❌ Redundant
def is_adult(age):
    if age >= 18:
        return True
    else:
        return False

# ✅ Direct
def is_adult(age):
    return age >= 18

# 5. Use dict.get() for defaults
# ❌ Long if...else
if key in config:
    value = config[key]
else:
    value = default

# ✅ One-liner
value = config.get(key, default)</pre>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        📋 Conditional Style Guide
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">When to Use if vs elif vs Multiple if</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Use if...elif for mutually exclusive cases
# (only ONE can be true)
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
# Can't be both A and B!

# Use multiple if for independent checks
# (multiple can be true)
if has_sword:
    attack += 10
if has_helmet:
    defense += 5
# Can have both sword AND helmet!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Naming Boolean Variables</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# ✅ Good boolean names (clear yes/no)
is_valid = True
has_permission = False
can_access = True
should_retry = False

# ❌ Bad boolean names (unclear)
status = True    # What does True mean?
check = False    # Check what?
flag = True      # Too generic

# Use in conditionals naturally:
if is_valid:           # Reads like English!
if has_permission:
if should_retry:</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Order Conditions by Likelihood</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Put most common cases first for efficiency!

# ❌ Checking rare case first
if score == 100:     # Very rare
    print("Perfect!")
elif score >= 50:    # Common
    print("Pass")
else:
    print("Fail")

# ✅ Check common case first
if score >= 50:      # Check this first (most common)
    print("Pass")
elif score == 100:   # Then perfect score
    print("Perfect!")
else:
    print("Fail")</pre>
                        </div>
                    </div>
                </div>

                <div class="tip-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Maya's Golden Rules for Conditionals</h4>
                        <p style="font-size:15px;line-height:1.8;">
                            <strong>1. Keep it simple</strong> – If you can't read it easily, simplify it<br>
                            <strong>2. Be explicit</strong> – Clear conditions > clever tricks<br>
                            <strong>3. Avoid deep nesting</strong> – Max 2-3 levels<br>
                            <strong>4. Use guard clauses</strong> – Check failure cases first<br>
                            <strong>5. Name booleans clearly</strong> – is_*, has_*, can_*, should_*<br>
                            <strong>6. Test edge cases</strong> – What if value is 0, None, or empty?<br>
                            <strong>7. Use elif wisely</strong> – For mutually exclusive cases only<br>
                            <strong>8. Return early</strong> – Don't nest when you can return
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BEST PRACTICES – CLEAN CONDITIONAL CODE

print("=" * 65)
print("🎯 PYTHONIC CONDITIONAL CODE")
print("=" * 65)
print()

# Example 1: Guard clauses vs nesting
print("GUARD CLAUSES (BETTER):")
def process_user(user, permission_level):
    # Check failure cases first
    if not user:
        return "Error: No user"
    if permission_level < 3:
        return "Error: Insufficient permission"
    if not user.get("is_active"):
        return "Error: User not active"
    
    # Happy path - no nesting!
    return f"Processing user: \${user['name']}"

user_data = {"name": "Maya", "is_active": True}
result = process_user(user_data, 5)
print(f"  \${result}")
print()

# Example 2: Simplify boolean returns
print("SIMPLIFIED BOOLEAN RETURN:")
def is_eligible(age, has_id):
    return age >= 18 and has_id  # Direct return!

print(f"  is_eligible(20, True): \${is_eligible(20, True)}")
print(f"  is_eligible(16, True): \${is_eligible(16, False)}")
print()

# Example 3: Use 'in' for multiple values
print("USE 'in' FOR MULTIPLE CHECKS:")
valid_commands = ("attack", "defend", "heal", "run")
command = "heal"
if command in valid_commands:
    print(f"  '{command}' is valid!")
else:
    print(f"  '{command}' is invalid")
print()

# Example 4: Dict.get() for defaults
print("dict.get() FOR DEFAULTS:")
config = {"volume": 80, "brightness": 50}
volume = config.get("volume", 100)      # Exists: 80
quality = config.get("quality", "high") # Missing: use "high"
print(f"  Volume: \${volume}, Quality: \${quality}")
print()

# Example 5: Clear boolean names
print("CLEAR BOOLEAN NAMES:")
is_authenticated = True
has_premium = False
can_download = is_authenticated and has_premium

print(f"  is_authenticated: \${is_authenticated}")
print(f"  has_premium: \${has_premium}")
print(f"  can_download: \${can_download}")`,
                explanation: `🎯 <strong>Best Practices Mastered!</strong><br><br>

<strong>Key Takeaways:</strong><br>
• Use guard clauses for early exit<br>
• Simplify boolean returns<br>
• Use <code>in</code> for multiple checks<br>
• Name booleans clearly<br>
• Return directly when possible<br><br>

<strong>Golden Rule:</strong><br>
"Readable code > clever code"<br><br>

<strong>Maya's Wisdom:</strong><br>
"Your future self will thank you!" 🎮`
            }
        },

    ], // end sections

    practiceExercises: [
        {
            id: "ex1", difficulty: "Easy",
            title: "Exercise 1: Basic if Statement",
            description: "Check if a player's health is above 0",
            starterCode: `# Write an if statement to check if health > 0
health = 75

# Your code here
`,
            solution: `health = 75

if health > 0:
    print("Player is alive!")
    print(f"Current health: \${health}")
else:
    print("Game Over")`,
            explanation: "Basic if statement checks a condition and executes code only if True!"
        },
        {
            id: "ex2", difficulty: "Easy",
            title: "Exercise 2: if...else",
            description: "Check if a player can enter (age >= 18)",
            starterCode: `# Check if age >= 18, print appropriate message
age = 16

# Your code here
`,
            solution: `age = 16

if age >= 18:
    print("Access granted!")
else:
    print("Access denied. Must be 18+")`,
            explanation: "if...else provides two paths — one for True, one for False!"
        },
        {
            id: "ex3", difficulty: "Easy",
            title: "Exercise 3: if...elif...else Grade System",
            description: "Assign letter grades based on score",
            starterCode: `# A: >= 90, B: >= 80, C: >= 70, D: >= 60, F: < 60
score = 85

# Your code here
`,
            solution: `score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Score: \${score}, Grade: \${grade}")`,
            explanation: "elif chains check multiple conditions in order, stopping at the first True!"
        },
        {
            id: "ex4", difficulty: "Easy",
            title: "Exercise 4: Comparison Operators",
            description: "Use all 6 comparison operators",
            starterCode: `# Use ==, !=, >, <, >=, <= to compare x and y
x = 10
y = 5

# Your code here
`,
            solution: `x = 10
y = 5

print(f"x == y: \${x == y}")  # Equal
print(f"x != y: \${x != y}")  # Not equal
print(f"x > y:  \${x > y}")   # Greater than
print(f"x < y:  \${x < y}")   # Less than
print(f"x >= y: \${x >= y}")  # Greater or equal
print(f"x <= y: \${x <= y}")  # Less or equal`,
            explanation: "Comparison operators return True or False based on the relationship!"
        },
        {
            id: "ex5", difficulty: "Easy",
            title: "Exercise 5: Logical and",
            description: "Check if player can enter dungeon (level >= 10 AND has_key)",
            starterCode: `# Player needs BOTH level >= 10 AND has_key = True
player_level = 12
has_key = True

# Your code here
`,
            solution: `player_level = 12
has_key = True

if player_level >= 10 and has_key:
    print("✅ You can enter the dungeon!")
else:
    print("❌ Requirements not met:")
    if player_level < 10:
        print("   - Level too low")
    if not has_key:
        print("   - Missing key")`,
            explanation: "AND requires BOTH conditions to be True. If either is False, the whole thing is False!"
        },
        {
            id: "ex6", difficulty: "Easy",
            title: "Exercise 6: Logical or",
            description: "Check if player can heal (has_potion OR near_fountain)",
            starterCode: `# Player can heal if they have EITHER a potion OR are near a fountain
has_potion = False
near_fountain = True

# Your code here
`,
            solution: `has_potion = False
near_fountain = True

if has_potion or near_fountain:
    print("💚 You can heal!")
    if has_potion:
        print("   Using potion")
    else:
        print("   Using fountain")
else:
    print("❤️ No healing available")`,
            explanation: "OR requires at least ONE condition to be True. Only False if both are False!"
        },
        {
            id: "ex7", difficulty: "Medium",
            title: "Exercise 7: Complex Conditions",
            description: "Combine AND and OR",
            starterCode: `# Can buy sword if: (gold >= 100 AND level >= 5) OR has_coupon
gold = 80
level = 7
has_coupon = False

# Your code here
`,
            solution: `gold = 80
level = 7
has_coupon = False

can_buy = (gold >= 100 and level >= 5) or has_coupon

if can_buy:
    print("🗡️ You can buy the sword!")
else:
    print("❌ Cannot buy sword")
    if not has_coupon:
        if gold < 100:
            print(f"   Need \${100 - gold} more gold")
        if level < 5:
            print(f"   Need \${5 - level} more levels")`,
            explanation: "Combine AND and OR with parentheses to control the logic!"
        },
        {
            id: "ex8", difficulty: "Medium",
            title: "Exercise 8: Nested Conditionals",
            description: "Build a decision tree for combat",
            starterCode: `# If alive, check health. If health > 50, attack. Else, check for potion.
is_alive = True
health = 40
has_potion = True

# Your code here
`,
            solution: `is_alive = True
health = 40
has_potion = True

if is_alive:
    if health > 50:
        print("⚔️ Attack!")
    else:
        if has_potion:
            print("💚 Use potion and heal!")
            health += 30
            print(f"   Health now: \${health}")
        else:
            print("🏃 Run away!")
else:
    print("💀 Game Over")`,
            explanation: "Nested conditionals create decision trees. Each level adds more detail to the logic!"
        },
        {
            id: "ex9", difficulty: "Medium",
            title: "Exercise 9: Ternary Operator",
            description: "Use ternary to assign status in one line",
            starterCode: `# Use ternary: status = "value_if_true" if condition else "value_if_false"
health = 35

# Assign status: "Alive" if health > 0 else "Dead"
`,
            solution: `health = 35

status = "Alive" if health > 0 else "Dead"
health_level = "High" if health > 70 else "Medium" if health > 30 else "Low"

print(f"Status: \${status}")
print(f"Health Level: \${health_level}")

# Practical use:
max_health = 100
capped_health = 100 if health > 100 else health
print(f"Capped health: \${capped_health}")`,
            explanation: "Ternary operator is a one-line if...else for simple value assignment!"
        },
        {
            id: "ex10", difficulty: "Medium",
            title: "Exercise 10: Truthy and Falsy",
            description: "Understand what values are truthy/falsy",
            starterCode: `# Test different values to see if they're truthy or falsy
values = [0, "", [], None, False, 1, "hello", [1, 2], True]

# For each value, print if it's truthy or falsy
`,
            solution: `values = [0, "", [], None, False, 1, "hello", [1, 2], True]

print("TRUTHY vs FALSY:")
for val in values:
    if val:
        print(f"  \${repr(val):15} → Truthy")
    else:
        print(f"  \${repr(val):15} → Falsy")

print()
print("Falsy values: False, None, 0, 0.0, '', [], {}, ()")
print("Everything else: Truthy!")

# Practical example
user_input = ""
name = user_input if user_input else "Guest"
print(f"Name: \${name}")`,
            explanation: "Falsy: False, None, 0, '', [], {}. Everything else is truthy!"
        },
        {
            id: "ex11", difficulty: "Medium",
            title: "Exercise 11: Guard Clauses",
            description: "Refactor nested code using guard clauses",
            starterCode: `# Refactor this nested code using guard clauses
def process_order(user, item, stock):
    if user:
        if user.get("is_verified"):
            if stock > 0:
                return "Order processed!"
    return "Cannot process"

# Rewrite using guard clauses
`,
            solution: `# ❌ Original nested version (hard to read)
def process_order_nested(user, item, stock):
    if user:
        if user.get("is_verified"):
            if stock > 0:
                return "Order processed!"
    return "Cannot process"

# ✅ Guard clause version (much clearer!)
def process_order(user, item, stock):
    if not user:
        return "Error: No user"
    if not user.get("is_verified"):
        return "Error: User not verified"
    if stock <= 0:
        return "Error: Out of stock"
    
    return "✅ Order processed!"

# Test
user = {"is_verified": True}
print(process_order(user, "sword", 5))
print(process_order(None, "sword", 5))`,
            explanation: "Guard clauses check failure cases first, avoiding deep nesting!"
        },
        {
            id: "ex12", difficulty: "Medium",
            title: "Exercise 12: Dictionary Dispatch",
            description: "Replace if...elif with dictionary",
            starterCode: `# Convert this if...elif to dictionary dispatch
command = "heal"

if command == "attack":
    result = "Attacked!"
elif command == "defend":
    result = "Defending!"
elif command == "heal":
    result = "Healing!"
else:
    result = "Unknown"

# Rewrite using dictionary
`,
            solution: `command = "heal"

# Dictionary dispatch
actions = {
    "attack": "⚔️ Attacked enemy!",
    "defend": "🛡️ Defending!",
    "heal": "💚 Healed 30 HP!",
    "run": "🏃 Running away!"
}

result = actions.get(command, "❌ Unknown command")
print(result)

# With functions
def attack():
    return "⚔️ Dealt 20 damage!"

def defend():
    return "🛡️ Reduced damage by 50%"

def heal():
    return "💚 Restored 30 HP!"

action_funcs = {
    "attack": attack,
    "defend": defend,
    "heal": heal
}

if command in action_funcs:
    result = action_funcs[command]()
    print(result)`,
            explanation: "Dictionary dispatch is cleaner than long if...elif chains for fixed options!"
        },
        {
            id: "ex13", difficulty: "Medium",
            title: "Exercise 13: any() and all()",
            description: "Use any() and all() for multiple checks",
            starterCode: `# Check if player has ANY weapon and ALL armor pieces
weapons = [False, False, True, False]  # has 3rd weapon
armor = [True, True, True, True]       # has all 4 pieces

# Use any() and all()
`,
            solution: `weapons = [False, False, True, False]
armor = [True, True, True, True]

has_any_weapon = any(weapons)
has_all_armor = all(armor)

print(f"Has any weapon: \${has_any_weapon}")
print(f"Has all armor: \${has_all_armor}")

if has_any_weapon and has_all_armor:
    print("✅ Ready for battle!")
else:
    print("⚠️ Not ready:")
    if not has_any_weapon:
        print("   - Need at least one weapon")
    if not has_all_armor:
        print("   - Missing armor pieces")

# Practical use
scores = [85, 92, 78, 88, 95]
all_passed = all(s >= 70 for s in scores)
any_excellent = any(s >= 90 for s in scores)

print(f"All passed (>=70): \${all_passed}")
print(f"Any excellent (>=90): \${any_excellent}")`,
            explanation: "any() returns True if at least one is True. all() returns True if all are True!"
        },
        {
            id: "ex14", difficulty: "Hard",
            title: "Exercise 14: Complex Combat System",
            description: "Build a multi-factor combat decision system",
            starterCode: `# Build combat AI that considers: health, enemy_count, has_backup, terrain
player_health = 60
enemy_count = 3
has_backup = False
terrain = "forest"  # "forest" gives defense bonus, "open" gives attack bonus

# Create complex decision logic
`,
            solution: `player_health = 60
enemy_count = 3
has_backup = False
terrain = "forest"

# Calculate modifiers
terrain_bonus = {
    "forest": {"defense": 1.5, "attack": 1.0},
    "open": {"defense": 1.0, "attack": 1.3},
    "castle": {"defense": 2.0, "attack": 0.8}
}

bonus = terrain_bonus.get(terrain, {"defense": 1.0, "attack": 1.0})
effective_health = player_health * bonus["defense"]

# Decision tree
print("COMBAT ANALYSIS:")
print(f"  Health: \${player_health}, Enemies: \${enemy_count}")
print(f"  Backup: \${has_backup}, Terrain: \${terrain}")
print(f"  Effective health: \${effective_health:.1f}")
print()

can_fight = (
    (effective_health > 70 and enemy_count <= 3) or
    (effective_health > 50 and enemy_count <= 2) or
    (has_backup and effective_health > 30)
)

if not can_fight:
    print("🏃 RETREAT!")
elif enemy_count == 1:
    print("⚔️ ATTACK aggressively!")
elif enemy_count == 2:
    print("⚔️🛡️ BALANCED approach")
else:
    print("🛡️ DEFENSIVE tactics")

if terrain == "forest":
    print("   💡 Use trees for cover!")`,
            explanation: "Complex systems need multiple factors combined with AND/OR logic and modifiers!"
        },
        {
            id: "ex15", difficulty: "Hard",
            title: "Exercise 15: State Machine",
            description: "Implement a game state machine",
            starterCode: `# States: "menu", "playing", "paused", "game_over"
# Implement state transitions
state = "menu"
action = "start"  # Actions: "start", "pause", "resume", "quit"

# Implement state machine logic
`,
            solution: `state = "menu"
action = "start"

print(f"Current state: \${state}")
print(f"Action: \${action}")
print()

# State machine with valid transitions
transitions = {
    "menu": {"start": "playing", "quit": "exit"},
    "playing": {"pause": "paused", "quit": "game_over"},
    "paused": {"resume": "playing", "quit": "menu"},
    "game_over": {"restart": "menu", "quit": "exit"}
}

if state in transitions:
    valid_actions = transitions[state]
    if action in valid_actions:
        new_state = valid_actions[action]
        print(f"✅ Transition: \${state} → \${new_state}")
        state = new_state
    else:
        print(f"❌ Invalid action '{action}' in state '{state}'")
        print(f"   Valid actions: \${list(valid_actions.keys())}")
else:
    print(f"❌ Unknown state: \${state}")

print(f"New state: \${state}")

# With actions
state_actions = {
    "menu": lambda: print("🎮 Showing main menu"),
    "playing": lambda: print("⚔️ Game running"),
    "paused": lambda: print("⏸️ Game paused"),
    "game_over": lambda: print("💀 Game over screen")
}

if state in state_actions:
    state_actions[state]()`,
            explanation: "State machines use dictionaries to map valid state transitions!"
        },
        {
            id: "ex16", difficulty: "Hard",
            title: "Exercise 16: Validation Pipeline",
            description: "Build a multi-stage validation system",
            starterCode: `# Validate user registration with multiple checks
user_data = {
    "username": "maya123",
    "email": "maya@game.com",
    "age": 17,
    "password": "pass"
}

# Validate: username length, email format, age >= 18, password length >= 8
`,
            solution: `user_data = {
    "username": "maya123",
    "email": "maya@game.com",
    "age": 17,
    "password": "pass"
}

def validate_user(data):
    errors = []
    
    # Username validation
    username = data.get("username", "")
    if len(username) < 3:
        errors.append("Username must be at least 3 characters")
    if len(username) > 20:
        errors.append("Username must be at most 20 characters")
    
    # Email validation (simple check)
    email = data.get("email", "")
    if "@" not in email or "." not in email:
        errors.append("Invalid email format")
    
    # Age validation
    age = data.get("age", 0)
    if age < 18:
        errors.append(f"Must be 18+. You are \${age}")
    
    # Password validation
    password = data.get("password", "")
    if len(password) < 8:
        errors.append("Password must be at least 8 characters")
    if not any(c.isupper() for c in password):
        errors.append("Password must contain uppercase letter")
    if not any(c.isdigit() for c in password):
        errors.append("Password must contain a number")
    
    return errors

errors = validate_user(user_data)

if errors:
    print("❌ Validation failed:")
    for err in errors:
        print(f"   • \${err}")
else:
    print("✅ Validation passed!")`,
            explanation: "Validation pipelines check multiple conditions and collect all errors!"
        },
        {
            id: "ex17", difficulty: "Hard",
            title: "Exercise 17: Priority System",
            description: "Implement task priority queue logic",
            starterCode: `# Tasks with priority, deadline, and dependencies
tasks = [
    {"name": "Fix bug", "priority": "high", "deadline": 2, "deps": []},
    {"name": "Write docs", "priority": "low", "deadline": 7, "deps": ["Fix bug"]},
    {"name": "Deploy", "priority": "critical", "deadline": 1, "deps": ["Fix bug"]}
]

# Sort by priority and deadline
`,
            solution: `tasks = [
    {"name": "Fix bug", "priority": "high", "deadline": 2, "deps": []},
    {"name": "Write docs", "priority": "low", "deadline": 7, "deps": ["Fix bug"]},
    {"name": "Deploy", "priority": "critical", "deadline": 1, "deps": ["Fix bug"]}
]

# Priority levels
priority_levels = {
    "critical": 4,
    "high": 3,
    "medium": 2,
    "low": 1
}

def get_task_score(task):
    # Higher priority = higher score
    priority_score = priority_levels.get(task["priority"], 0) * 100
    # Sooner deadline = higher score
    deadline_score = (10 - task["deadline"]) * 10
    # Fewer dependencies = higher score
    deps_score = (5 - len(task["deps"])) * 5
    
    return priority_score + deadline_score + deps_score

# Sort by score
sorted_tasks = sorted(tasks, key=get_task_score, reverse=True)

print("TASK PRIORITY ORDER:")
for i, task in enumerate(sorted_tasks, 1):
    score = get_task_score(task)
    print(f"\${i}. {task['name']}")
    print(f"   Priority: \${task['priority']}, Deadline: {task['deadline']} days")
    print(f"   Dependencies: \${task['deps'] if task['deps'] else 'None'}")
    print(f"   Score: \${score}")
    print()`,
            explanation: "Priority systems combine multiple factors with weighted scoring!"
        },
        {
            id: "ex18", difficulty: "Hard",
            title: "Exercise 18: Rule Engine",
            description: "Build a flexible rule-based system",
            starterCode: `# Create a discount rule engine
order = {
    "total": 150,
    "item_count": 5,
    "is_member": True,
    "first_purchase": False
}

# Rules: 20% if total > 100, 10% if member, 5% if first purchase
`,
            solution: `order = {
    "total": 150,
    "item_count": 5,
    "is_member": True,
    "first_purchase": False
}

# Rule definition
rules = [
    {
        "name": "Bulk order discount",
        "condition": lambda o: o["total"] > 100,
        "discount": 0.20,
        "priority": 1
    },
    {
        "name": "Member discount",
        "condition": lambda o: o["is_member"],
        "discount": 0.10,
        "priority": 2
    },
    {
        "name": "First purchase bonus",
        "condition": lambda o: o["first_purchase"],
        "discount": 0.15,
        "priority": 1
    },
    {
        "name": "Large cart discount",
        "condition": lambda o: o["item_count"] >= 5,
        "discount": 0.05,
        "priority": 3
    }
]

print(f"Order total: \$\${order['total']}")
print()

# Apply rules
applicable_rules = []
for rule in rules:
    if rule["condition"](order):
        applicable_rules.append(rule)
        print(f"✅ \${rule['name']}: {rule['discount']*100}% off")

# Take best discount
if applicable_rules:
    best_rule = max(applicable_rules, key=lambda r: r["discount"])
    discount_amount = order["total"] * best_rule["discount"]
    final_total = order["total"] - discount_amount
    
    print()
    print(f"Best discount: \${best_rule['name']}")
    print(f"Discount: \$\${discount_amount:.2f}")
    print(f"Final total: \$\${final_total:.2f}")
else:
    print("No discounts available")`,
            explanation: "Rule engines use lambda functions to create flexible, configurable logic!"
        },
        {
            id: "ex19", difficulty: "Hard",
            title: "Exercise 19: Permission System",
            description: "Implement role-based access control",
            starterCode: `# User roles and permissions
user = {
    "role": "editor",
    "department": "content"
}

# Define permissions for roles
`,
            solution: `user = {
    "role": "editor",
    "department": "content",
    "is_verified": True
}

# Permission system
permissions = {
    "admin": ["read", "write", "delete", "manage_users", "view_analytics"],
    "editor": ["read", "write", "view_analytics"],
    "viewer": ["read"],
    "guest": []
}

department_restrictions = {
    "content": ["delete_content"],
    "tech": ["deploy", "access_server"],
    "hr": ["view_salaries"]
}

def has_permission(user, action):
    # Get base permissions from role
    base_perms = permissions.get(user["role"], [])
    
    # Add department-specific permissions
    dept_perms = department_restrictions.get(user["department"], [])
    
    # Combine
    all_perms = set(base_perms + dept_perms)
    
    # Additional checks
    if action == "delete" and not user.get("is_verified"):
        return False
    
    return action in all_perms

# Test permissions
actions = ["read", "write", "delete", "manage_users", "delete_content"]

print(f"User: \${user['role']} in {user['department']}")
print(f"Verified: \${user['is_verified']}")
print()
print("PERMISSIONS:")

for action in actions:
    allowed = has_permission(user, action)
    status = "✅" if allowed else "❌"
    print(f"  \${status} \${action}")`,
            explanation: "Permission systems combine role-based and attribute-based access control!"
        },
        {
            id: "ex20", difficulty: "Hard",
            title: "Exercise 20: Complete Game AI",
            description: "Build a complete enemy AI decision system",
            starterCode: `# Enemy AI that considers: health, player distance, allies nearby, terrain
enemy = {
    "health": 60,
    "max_health": 100,
    "type": "warrior"
}

player_distance = 15  # meters
allies_nearby = 1
terrain = "open"

# Build complete AI
`,
            solution: `import random

enemy = {
    "health": 60,
    "max_health": 100,
    "type": "warrior",
    "aggression": 0.7
}

player_distance = 15
allies_nearby = 1
terrain = "open"

def enemy_ai(enemy, player_dist, allies, terrain):
    health_percent = enemy["health"] / enemy["max_health"]
    
    print("ENEMY AI DECISION:")
    print(f"  Health: \${enemy['health']}/{enemy['max_health']} ({health_percent*100:.0f}%)")
    print(f"  Player distance: \${player_dist}m")
    print(f"  Allies nearby: \${allies}")
    print(f"  Terrain: \${terrain}")
    print()
    
    # Critical health - flee!
    if health_percent < 0.3:
        if allies >= 2:
            return "call_for_help"
        else:
            return "flee"
    
    # Terrain considerations
    terrain_modifiers = {
        "open": {"attack": 1.2, "defense": 0.8},
        "forest": {"attack": 0.9, "defense": 1.3},
        "castle": {"attack": 0.8, "defense": 1.5}
    }
    
    mod = terrain_modifiers.get(terrain, {"attack": 1.0, "defense": 1.0})
    
    # Distance-based decisions
    if player_dist < 5:
        # Close range
        if enemy["type"] == "warrior":
            return "melee_attack"
        else:
            return "dodge_back"
    
    elif player_dist < 15:
        # Medium range
        if health_percent > 0.7 and allies >= 1:
            return "aggressive_advance"
        elif health_percent > 0.5:
            return "cautious_advance"
        else:
            return "ranged_attack"
    
    else:
        # Long range
        if allies >= 2:
            return "coordinate_attack"
        elif random.random() < enemy["aggression"]:
            return "advance"
        else:
            return "patrol"

action = enemy_ai(enemy, player_distance, allies_nearby, terrain)

action_descriptions = {
    "flee": "🏃 Retreating to safety!",
    "call_for_help": "📢 Calling reinforcements!",
    "melee_attack": "⚔️ Close combat attack!",
    "dodge_back": "↩️ Dodging backwards!",
    "aggressive_advance": "⚡ Charging forward!",
    "cautious_advance": "🐾 Moving carefully forward",
    "ranged_attack": "🏹 Firing from distance",
    "coordinate_attack": "🤝 Coordinating with allies",
    "advance": "➡️ Moving toward player",
    "patrol": "👁️ Maintaining position"
}

print(f"DECISION: \${action_descriptions[action]}")`,
            explanation: "Complete AI systems combine health, position, allies, terrain, and randomness for realistic behavior!"
        }
    ],

    summary: `
        <h3>🎉 Congratulations! You've Mastered Python Conditionals!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4>What You've Learned</h4>
                <p style="font-size:15px;line-height:1.8;">
                    <strong>1. Basic Conditionals:</strong> if, elif, else syntax and usage<br>
                    <strong>2. Comparison Operators:</strong> ==, !=, &gt;, &lt;, &gt;=, &lt;=, in, is<br>
                    <strong>3. Logical Operators:</strong> and, or, not for combining conditions<br>
                    <strong>4. Nested Conditions:</strong> Decision trees and complex logic<br>
                    <strong>5. Ternary Operator:</strong> One-line conditional expressions<br>
                    <strong>6. Advanced Patterns:</strong> Guard clauses, dict dispatch, any/all<br>
                    <strong>7. Best Practices:</strong> Clean, Pythonic conditional code
                </p>
            </div>
        </div>

        <div class="tip-box">
            <div class="box-icon">🎮</div>
            <div class="box-content">
                <h4>Maya's Final Wisdom</h4>
                <p style="font-size:16px;line-height:1.9;">
                    "Conditionals are the foundation of all game logic! Every decision your
                    program makes — from checking if a player won, to determining enemy behavior —
                    uses if...else. Master these, and you can build ANY logic system!"
                </p>
                <p style="font-size:15px;margin-top:15px;">
                    <strong>Remember:</strong><br>
                    • Keep conditions simple and readable<br>
                    • Use guard clauses to avoid deep nesting<br>
                    • Name boolean variables clearly (is_*, has_*, can_*)<br>
                    • Test edge cases (0, None, empty values)<br>
                    • Readable code beats clever code every time!
                </p>
            </div>
        </div>

        <div class="visual-container">
            <h4>🚀 Next Steps</h4>
            <p style="font-size:16px;line-height:1.9;">
                Now that you've mastered conditionals, you're ready for:<br><br>
                <strong>• Match Statements</strong> — Python's new switch/case (3.10+)<br>
                <strong>• While Loops</strong> — Repeat code while a condition is True<br>
                <strong>• For Loops</strong> — Iterate over sequences<br>
                <strong>• Functions</strong> — Reusable code blocks
            </p>
        </div>
    `
};