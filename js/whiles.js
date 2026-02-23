var whiles = {
    title: "Python While Loops – Complete Mastery",
    description: "Master Python While Loops with Leo's Robot Factory!",
    breadcrumb: ["Control Flow", "While Loops"],

    sections: [

        // ─── SECTION 1: INTRO ─────────────────────────────────────
        {
            id: "while-story-intro",
            title: "🏭 Leo's Robot Factory – Introduction to While Loops",
            content: `
                <h3>🏭 Leo's Robot Factory – Why We Need While Loops!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🤖</div>
                        <h4 class="beginner-tip-title">Meet Leo – Building a Robot Assembly Line!</h4>
                    </div>
                    <p style="font-size:18px;line-height:1.9;color:var(--text-primary);">
                        Leo is a 19-year-old robotics engineer building a robot assembly line in Python.
                        He quickly realized: factories need to <strong>REPEAT</strong> tasks until a goal is met!
                    </p>
                    <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# ❌ Leo's first (terrible) attempt:
robots_built = 0
# How do I keep building robots until I have 10?
# Do I copy-paste the same line 10 times?!
build_robot()  # Robot 1
build_robot()  # Robot 2
build_robot()  # Robot 3
# ... 7 more times?! 😱 This is madness!</pre>
                    <p style="font-size:17px;line-height:1.9;color:var(--text-primary);margin-top:10px;">
                        <strong>The solution: while loops!</strong> Your code can now repeat itself
                        automatically, running the same block OVER and OVER until a condition becomes False!
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🔄 What Is a While Loop? — Visual Anatomy</h4>
                    <svg viewBox="0 0 900 560" style="max-width:100%;height:auto;">
                        <rect width="900" height="560" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">Python While Loop – Complete Anatomy</text>

                        <!-- Start -->
                        <rect x="350" y="60" width="200" height="50" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="25"/>
                        <text x="450" y="90" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">Start: robots_built = 0</text>

                        <!-- Arrow down -->
                        <line x1="450" y1="110" x2="450" y2="145" stroke="#818cf8" stroke-width="3" marker-end="url(#wArrowBlue)"/>

                        <!-- Diamond decision -->
                        <path d="M 450 145 L 570 200 L 450 255 L 330 200 Z" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/>
                        <text x="450" y="195" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">robots_built</text>
                        <text x="450" y="213" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">&lt; 10?</text>

                        <!-- True path (down) -->
                        <line x1="450" y1="255" x2="450" y2="290" stroke="#10b981" stroke-width="3" marker-end="url(#wArrowGreen)"/>
                        <text x="470" y="278" fill="#10b981" font-size="13" font-weight="bold">True ✅</text>

                        <!-- Loop body -->
                        <rect x="300" y="290" width="300" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="450" y="318" text-anchor="middle" fill="#e2e8f0" font-size="14" font-family="monospace">build_robot()</text>
                        <text x="450" y="340" text-anchor="middle" fill="#e2e8f0" font-size="14" font-family="monospace">robots_built += 1</text>
                        <text x="450" y="358" text-anchor="middle" fill="#94a3b8" font-size="11">← Loop Body (runs each iteration)</text>

                        <!-- Loop back arrow -->
                        <line x1="600" y1="330" x2="680" y2="330" stroke="#818cf8" stroke-width="3"/>
                        <line x1="680" y1="330" x2="680" y2="200" stroke="#818cf8" stroke-width="3"/>
                        <line x1="680" y1="200" x2="570" y2="200" stroke="#818cf8" stroke-width="3" marker-end="url(#wArrowBlue)"/>
                        <text x="700" y="270" fill="#818cf8" font-size="12" font-weight="bold" transform="rotate(-90,700,270)">Loop Back</text>

                        <!-- False path (right from diamond) -->
                        <line x1="330" y1="200" x2="200" y2="200" stroke="#ef4444" stroke-width="3" marker-end="url(#wArrowRed)"/>
                        <text x="275" y="193" fill="#ef4444" font-size="13" font-weight="bold">False ❌</text>

                        <line x1="200" y1="200" x2="200" y2="430" stroke="#ef4444" stroke-width="3"/>
                        <line x1="200" y1="430" x2="350" y2="430" stroke="#ef4444" stroke-width="3" marker-end="url(#wArrowRed)"/>

                        <!-- End -->
                        <rect x="350" y="405" width="200" height="50" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="25"/>
                        <text x="450" y="435" text-anchor="middle" fill="#ef4444" font-size="15" font-weight="bold">End: 10 robots built! 🎉</text>

                        <!-- Key properties -->
                        <rect x="50" y="470" width="800" height="75" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="495" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">3 Key Properties of While Loops</text>

                        <text x="80" y="520" fill="#10b981" font-size="13" font-weight="bold">✅ Condition-Based:</text>
                        <text x="80" y="535" fill="#e2e8f0" font-size="12">Runs as long as condition is True</text>

                        <text x="350" y="520" fill="#3b82f6" font-size="13" font-weight="bold">✅ Repeating:</text>
                        <text x="350" y="535" fill="#e2e8f0" font-size="12">Same code block runs multiple times</text>

                        <text x="620" y="520" fill="#f59e0b" font-size="13" font-weight="bold">✅ Must End:</text>
                        <text x="620" y="535" fill="#e2e8f0" font-size="12">Condition MUST become False or infinite loop!</text>

                        <!-- Arrow markers -->
                        <defs>
                            <marker id="wArrowBlue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#818cf8"/>
                            </marker>
                            <marker id="wArrowGreen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#10b981"/>
                            </marker>
                            <marker id="wArrowRed" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#ef4444"/>
                            </marker>
                        </defs>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Real Life While Loops – You Use Them Every Day!</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Real life is FULL of while loops:

"While I'm hungry → keep eating"
"While the alarm hasn't rung → keep sleeping"
"While there are dirty dishes → keep washing"
"While the car has fuel → keep driving"
"While the homework isn't done → keep working"

# In Python:
while hungry:
    eat_food()
    check_if_full()   # Eventually hungry becomes False!

# The KEY difference from if:
# if → checks ONCE, runs block once (or not at all)
# while → checks REPEATEDLY, runs block MANY times

# Think of it like:
# if   = "Should I do this?"        (one-time check)
# while = "Should I do this AGAIN?" (repeated check)</pre>
                    </div>
                </div>

                <div class="visual-container">
                    <h4>🧠 How While Loops Work in Memory</h4>
                    <svg viewBox="0 0 900 460" style="max-width:100%;height:auto;">
                        <rect width="900" height="460" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">While Loop – Step-by-Step Memory Trace</text>
                        <text x="450" y="56" text-anchor="middle" fill="#94a3b8" font-size="14">while count &lt; 3:  count += 1</text>

                        <!-- Step 1: Initialization -->
                        <rect x="30" y="75" width="170" height="170" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="115" y="98" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">Step 1: Init</text>
                        <rect x="50" y="108" width="130" height="30" fill="#0f172a" stroke="#818cf8" stroke-width="1" rx="4"/>
                        <text x="115" y="128" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">count = 0</text>
                        <text x="115" y="160" text-anchor="middle" fill="#f59e0b" font-size="12">Check: 0 &lt; 3?</text>
                        <text x="115" y="178" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">True ✅</text>
                        <text x="115" y="200" text-anchor="middle" fill="#94a3b8" font-size="11">→ Enter loop body</text>
                        <text x="115" y="230" text-anchor="middle" fill="#818cf8" font-size="11">Output: (nothing yet)</text>

                        <!-- Arrow -->
                        <text x="215" y="160" fill="#818cf8" font-size="20">→</text>

                        <!-- Step 2: Iteration 1 -->
                        <rect x="240" y="75" width="170" height="170" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="325" y="98" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">Step 2: Loop 1</text>
                        <rect x="260" y="108" width="130" height="30" fill="#0f172a" stroke="#818cf8" stroke-width="1" rx="4"/>
                        <text x="325" y="128" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">count = 1</text>
                        <text x="325" y="160" text-anchor="middle" fill="#f59e0b" font-size="12">Check: 1 &lt; 3?</text>
                        <text x="325" y="178" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">True ✅</text>
                        <text x="325" y="200" text-anchor="middle" fill="#94a3b8" font-size="11">→ Run body again</text>
                        <text x="325" y="230" text-anchor="middle" fill="#818cf8" font-size="11">Output: 1</text>

                        <!-- Arrow -->
                        <text x="425" y="160" fill="#818cf8" font-size="20">→</text>

                        <!-- Step 3: Iteration 2 -->
                        <rect x="450" y="75" width="170" height="170" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="535" y="98" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">Step 3: Loop 2</text>
                        <rect x="470" y="108" width="130" height="30" fill="#0f172a" stroke="#818cf8" stroke-width="1" rx="4"/>
                        <text x="535" y="128" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">count = 2</text>
                        <text x="535" y="160" text-anchor="middle" fill="#f59e0b" font-size="12">Check: 2 &lt; 3?</text>
                        <text x="535" y="178" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">True ✅</text>
                        <text x="535" y="200" text-anchor="middle" fill="#94a3b8" font-size="11">→ Run body again</text>
                        <text x="535" y="230" text-anchor="middle" fill="#818cf8" font-size="11">Output: 1, 2</text>

                        <!-- Arrow -->
                        <text x="635" y="160" fill="#818cf8" font-size="20">→</text>

                        <!-- Step 4: Exit -->
                        <rect x="660" y="75" width="210" height="170" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="8"/>
                        <text x="765" y="98" text-anchor="middle" fill="#ef4444" font-size="14" font-weight="bold">Step 4: Loop 3 → Exit</text>
                        <rect x="680" y="108" width="170" height="30" fill="#0f172a" stroke="#818cf8" stroke-width="1" rx="4"/>
                        <text x="765" y="128" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">count = 3</text>
                        <text x="765" y="160" text-anchor="middle" fill="#f59e0b" font-size="12">Check: 3 &lt; 3?</text>
                        <text x="765" y="178" text-anchor="middle" fill="#ef4444" font-size="14" font-weight="bold">False ❌</text>
                        <text x="765" y="200" text-anchor="middle" fill="#94a3b8" font-size="11">→ EXIT loop!</text>
                        <text x="765" y="230" text-anchor="middle" fill="#818cf8" font-size="11">Output: 1, 2, 3</text>

                        <!-- Memory box -->
                        <rect x="50" y="270" width="800" height="175" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="10"/>
                        <text x="450" y="298" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">🧠 What Happens in Memory at Each Step</text>

                        <text x="80" y="325" fill="#e2e8f0" font-size="13" font-family="monospace">count = 0</text>
                        <text x="250" y="325" fill="#94a3b8" font-size="12">→ Python creates variable 'count' in memory, stores 0</text>

                        <text x="80" y="350" fill="#e2e8f0" font-size="13" font-family="monospace">while count &lt; 3:</text>
                        <text x="250" y="350" fill="#94a3b8" font-size="12">→ Python evaluates expression, gets True or False (boolean)</text>

                        <text x="80" y="375" fill="#e2e8f0" font-size="13" font-family="monospace">    count += 1</text>
                        <text x="250" y="375" fill="#94a3b8" font-size="12">→ Python reads current count, adds 1, stores NEW value back</text>

                        <text x="80" y="400" fill="#e2e8f0" font-size="13" font-family="monospace"># After loop</text>
                        <text x="250" y="400" fill="#94a3b8" font-size="12">→ count still exists! Value is 3 (the value that made condition False)</text>

                        <text x="80" y="425" fill="#f59e0b" font-size="12" font-weight="bold">⚠️ KEY:</text>
                        <text x="160" y="425" fill="#f59e0b" font-size="12">Variable is NOT destroyed after loop. It keeps its last value!</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>DANGER: Infinite Loops – The #1 Beginner Mistake!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# ❌ INFINITE LOOP – This NEVER stops!
count = 0
while count < 10:
    print(count)
    # FORGOT to increment count! 😱
    # count stays 0 forever → 0 < 10 is ALWAYS True!

# ❌ ALSO INFINITE – Condition never becomes False!
x = 1
while x > 0:
    x += 1   # x gets BIGGER, so x > 0 is ALWAYS True!

# ✅ CORRECT – Condition eventually becomes False
count = 0
while count < 10:
    print(count)
    count += 1   # count increases → eventually 10 < 10 = False!

# 💡 RULE: Always make sure SOMETHING in the loop body
# changes a variable that the condition checks!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# LEO'S ROBOT FACTORY – WHILE LOOP INTRODUCTION

print("=" * 65)
print("🏭 LEO'S ROBOT ASSEMBLY LINE")
print("=" * 65)
print()

# Without while loop (terrible approach)
print("❌ WITHOUT WHILE LOOP (copy-paste madness):")
print("  Building robot 1...")
print("  Building robot 2...")
print("  Building robot 3...")
print("  (imagine doing this 100 times!)")
print()

# With while loop (smart approach!)
print("✅ WITH WHILE LOOP (smart!):")
robots_built = 0
target = 5

while robots_built < target:
    robots_built += 1
    print(f"  🤖 Robot #{robots_built} assembled!")

print(f"  ✅ Done! {robots_built} robots built!")
print()

# How it works step by step
print("STEP-BY-STEP TRACE:")
count = 0
while count < 3:
    count += 1
    print(f"  Iteration {count}: count is now {count}, check {count} < 3 → {count < 3}")

print(f"  Loop ended! count = {count}")
print()

# Key insight
print("KEY INSIGHT:")
print("  if   → checks ONCE  (one-time decision)")
print("  while → checks REPEATEDLY (loop until False)")
print()
print("  Syntax:")
print("    while condition:")
print("        # code block (indented)")
print("        # must change something to avoid infinite loop!")`,
                explanation: `🏭 <strong>While Loop Introduction Complete!</strong><br><br>

<strong>What Is a While Loop?</strong><br>
• Repeats a code block while a condition is True<br>
• Stops when the condition becomes False<br>
• MUST update something to avoid infinite loops!<br><br>

<strong>Syntax:</strong><br>
• <code>while condition:</code> — must end with :<br>
• Indent the code block (4 spaces)<br>
• Something MUST change inside the loop!<br><br>

<strong>Leo's Insight:</strong><br>
"Why copy-paste 100 times when a loop does it in 3 lines?" 🤖`
            }
        },

        // ─── SECTION 2: WHILE LOOP SYNTAX & PATTERNS ─────────────
        {
            id: "while-syntax-patterns",
            title: "📝 While Loop – Complete Syntax & Patterns",
            content: `
                <h3>📝 While Loop – Every Variation Explained</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Python's while loop is versatile! You can use it with counters, sentinels,
                    flags, and even with <strong>else</strong>. Let's explore every pattern!
                </p>

                <div class="visual-container">
                    <h4>📝 All While Loop Patterns</h4>
                    <svg viewBox="0 0 900 750" style="max-width:100%;height:auto;">
                        <rect width="900" height="750" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">6 While Loop Patterns in Python</text>

                        <!-- Pattern 1: Counter-controlled -->
                        <rect x="50" y="55" width="380" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="240" y="83" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">1. Counter-Controlled Loop</text>
                        <text x="70" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">count = 0</text>
                        <text x="70" y="128" fill="#e2e8f0" font-size="13" font-family="monospace">while count &lt; 5:</text>
                        <text x="70" y="146" fill="#e2e8f0" font-size="13" font-family="monospace">    print(count)</text>
                        <text x="70" y="164" fill="#e2e8f0" font-size="13" font-family="monospace">    count += 1</text>
                        <text x="70" y="178" fill="#94a3b8" font-size="12">Use: Known number of repetitions</text>

                        <!-- Pattern 2: Sentinel-controlled -->
                        <rect x="470" y="55" width="380" height="130" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="660" y="83" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">2. Sentinel-Controlled Loop</text>
                        <text x="490" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">user_input = ""</text>
                        <text x="490" y="128" fill="#e2e8f0" font-size="13" font-family="monospace">while user_input != "quit":</text>
                        <text x="490" y="146" fill="#e2e8f0" font-size="13" font-family="monospace">    user_input = input()</text>
                        <text x="490" y="164" fill="#e2e8f0" font-size="13" font-family="monospace">    process(user_input)</text>
                        <text x="490" y="178" fill="#94a3b8" font-size="12">Use: Stop at special "sentinel" value</text>

                        <!-- Pattern 3: Flag-controlled -->
                        <rect x="50" y="200" width="380" height="130" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="240" y="228" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">3. Flag-Controlled Loop</text>
                        <text x="70" y="255" fill="#e2e8f0" font-size="13" font-family="monospace">game_running = True</text>
                        <text x="70" y="273" fill="#e2e8f0" font-size="13" font-family="monospace">while game_running:</text>
                        <text x="70" y="291" fill="#e2e8f0" font-size="13" font-family="monospace">    play_turn()</text>
                        <text x="70" y="309" fill="#e2e8f0" font-size="13" font-family="monospace">    if game_over:</text>
                        <text x="70" y="323" fill="#e2e8f0" font-size="13" font-family="monospace">        game_running = False</text>

                        <!-- Pattern 4: while True + break -->
                        <rect x="470" y="200" width="380" height="130" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="660" y="228" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">4. while True + break</text>
                        <text x="490" y="255" fill="#e2e8f0" font-size="13" font-family="monospace">while True:</text>
                        <text x="490" y="273" fill="#e2e8f0" font-size="13" font-family="monospace">    data = get_data()</text>
                        <text x="490" y="291" fill="#e2e8f0" font-size="13" font-family="monospace">    if data == "done":</text>
                        <text x="490" y="309" fill="#e2e8f0" font-size="13" font-family="monospace">        break</text>
                        <text x="490" y="323" fill="#94a3b8" font-size="12">Use: Check exit condition INSIDE loop</text>

                        <!-- Pattern 5: while...else -->
                        <rect x="50" y="348" width="380" height="150" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="240" y="376" text-anchor="middle" fill="#8b5cf6" font-size="15" font-weight="bold">5. while...else (Unique to Python!)</text>
                        <text x="70" y="403" fill="#e2e8f0" font-size="13" font-family="monospace">count = 0</text>
                        <text x="70" y="421" fill="#e2e8f0" font-size="13" font-family="monospace">while count &lt; 5:</text>
                        <text x="70" y="439" fill="#e2e8f0" font-size="13" font-family="monospace">    count += 1</text>
                        <text x="70" y="457" fill="#e2e8f0" font-size="13" font-family="monospace">else:</text>
                        <text x="70" y="475" fill="#e2e8f0" font-size="13" font-family="monospace">    print("Done!")</text>
                        <text x="70" y="490" fill="#94a3b8" font-size="12">else runs if loop ends normally (no break)</text>

                        <!-- Pattern 6: Nested while -->
                        <rect x="470" y="348" width="380" height="150" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="660" y="376" text-anchor="middle" fill="#06b6d4" font-size="15" font-weight="bold">6. Nested While Loops</text>
                        <text x="490" y="403" fill="#e2e8f0" font-size="13" font-family="monospace">row = 0</text>
                        <text x="490" y="421" fill="#e2e8f0" font-size="13" font-family="monospace">while row &lt; 3:</text>
                        <text x="490" y="439" fill="#e2e8f0" font-size="13" font-family="monospace">    col = 0</text>
                        <text x="490" y="457" fill="#e2e8f0" font-size="13" font-family="monospace">    while col &lt; 3:</text>
                        <text x="490" y="475" fill="#e2e8f0" font-size="13" font-family="monospace">        print(row, col)</text>
                        <text x="490" y="490" fill="#e2e8f0" font-size="13" font-family="monospace">        col += 1</text>

                        <!-- Comparison table -->
                        <rect x="50" y="515" width="800" height="95" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="10"/>
                        <text x="450" y="543" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">while vs for – When to Use Which?</text>

                        <text x="80" y="570" fill="#f59e0b" font-size="13" font-weight="bold">while loop:</text>
                        <text x="200" y="570" fill="#e2e8f0" font-size="12">Unknown iterations, user input, game loops, condition-based</text>

                        <text x="80" y="595" fill="#f59e0b" font-size="13" font-weight="bold">for loop:</text>
                        <text x="200" y="595" fill="#e2e8f0" font-size="12">Known iterations, iterating over lists/ranges, sequence processing</text>

                        <!-- Critical rules -->
                        <rect x="50" y="625" width="800" height="110" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="450" y="653" text-anchor="middle" fill="#ef4444" font-size="15" font-weight="bold">⚠️ CRITICAL RULES FOR WHILE LOOPS</text>
                        <text x="70" y="678" fill="#e2e8f0" font-size="12">1. Condition must end with colon (:)     2. Body must be indented (4 spaces)</text>
                        <text x="70" y="698" fill="#e2e8f0" font-size="12">3. Something MUST change in body to avoid infinite loop</text>
                        <text x="70" y="718" fill="#e2e8f0" font-size="12">4. while True is OK only with break inside     5. else runs ONLY if no break occurred</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Critical: while...else – The Most Misunderstood Feature</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# Many beginners think else runs when the condition is False.
# That's PARTIALLY true, but there's a twist with break!

# ✅ else RUNS – loop completed normally
count = 0
while count < 3:
    count += 1
else:
    print("Loop finished normally!")  # ✅ This PRINTS!

# ❌ else SKIPPED – loop was broken!
count = 0
while count < 3:
    count += 1
    if count == 2:
        break     # Exit early!
else:
    print("This won't print!")  # ❌ SKIPPED because of break!

# RULE: else runs ONLY if while condition becomes False naturally
# If break is used, else is SKIPPED!

# Real use: searching for something
found = False
index = 0
items = [1, 3, 5, 7, 9]
while index < len(items):
    if items[index] == 5:
        print("Found 5!")
        found = True
        break
    index += 1
else:
    print("5 not found in list")  # Only runs if break never happened</pre>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        🔍 How Python Executes a While Loop (Step-by-Step)
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Evaluate the Condition</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
robots = 0

# Python evaluates: robots < 3
# 0 < 3 → True → ENTER the loop body
while robots < 3:
    # This code runs because condition was True</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Execute the Body</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
while robots < 3:
    print(f"Building robot {robots + 1}")  # Runs!
    robots += 1                             # MUST update!
    # After body, Python jumps BACK to the condition check</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Re-check Condition (Loop Back)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# After robots += 1, robots is now 1
# Python goes BACK to: while robots < 3
# 1 < 3 → True → Run body AGAIN
# ... keeps going until 3 < 3 → False → EXIT!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Exit When False</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# When robots = 3:
# while 3 < 3 → False → SKIP the body
# Python continues with code AFTER the while block
print("Assembly complete!")  # This runs after loop ends</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# WHILE LOOP – ALL PATTERNS DEMONSTRATED

print("=" * 65)
print("📝 ALL WHILE LOOP PATTERNS")
print("=" * 65)
print()

# Pattern 1: Counter-controlled
print("1. COUNTER-CONTROLLED:")
count = 0
while count < 5:
    print(f"   Count: {count}")
    count += 1
print(f"   Final count: {count}")
print()

# Pattern 2: Sentinel-controlled (simulated)
print("2. SENTINEL-CONTROLLED:")
commands = ["move", "attack", "heal", "quit"]
index = 0
while commands[index] != "quit":
    print(f"   Executing: {commands[index]}")
    index += 1
print("   Player quit the game!")
print()

# Pattern 3: Flag-controlled
print("3. FLAG-CONTROLLED:")
game_running = True
turns = 0
while game_running:
    turns += 1
    print(f"   Turn {turns}")
    if turns >= 3:
        game_running = False
print(f"   Game ended after {turns} turns")
print()

# Pattern 4: while True + break
print("4. WHILE TRUE + BREAK:")
attempts = 0
while True:
    attempts += 1
    print(f"   Attempt {attempts}")
    if attempts >= 3:
        print("   Max attempts reached!")
        break
print()

# Pattern 5: while...else
print("5. WHILE...ELSE:")
n = 0
while n < 3:
    print(f"   n = {n}")
    n += 1
else:
    print("   ✅ Loop completed normally (else ran!)")
print()

print("5b. WHILE...ELSE WITH BREAK:")
n = 0
while n < 5:
    if n == 2:
        print(f"   Breaking at n = {n}")
        break
    print(f"   n = {n}")
    n += 1
else:
    print("   This won't print (break was used)")
print()

# Pattern 6: Nested while
print("6. NESTED WHILE:")
row = 0
while row < 3:
    col = 0
    line = "   "
    while col < 4:
        line += f"({row},{col}) "
        col += 1
    print(line)
    row += 1`,
                explanation: `📝 <strong>All While Loop Patterns Mastered!</strong><br><br>

<strong>6 Patterns:</strong><br>
• Counter-controlled — known repetitions<br>
• Sentinel — stop at special value<br>
• Flag — boolean control variable<br>
• while True + break — exit from inside<br>
• while...else — runs if no break<br>
• Nested — loops inside loops<br><br>

<strong>Key Rule:</strong><br>
Always ensure the condition can become False!<br><br>

<strong>Leo's Tip:</strong><br>
"Counter loops for production quotas, flag loops for game states!" 🏭`
            }
        },

        // ─── SECTION 3: BREAK, CONTINUE, PASS ───────────────────
        {
            id: "break-continue-pass",
            title: "🎮 break, continue, pass – Loop Control",
            content: `
                <h3>🎮 break, continue, pass – Controlling Loop Execution</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Python gives you 3 keywords to control loop flow: <strong>break</strong> (exit immediately),
                    <strong>continue</strong> (skip to next iteration), and <strong>pass</strong> (do nothing placeholder).
                </p>

                <div class="visual-container">
                    <h4>🎮 break vs continue vs pass – Visual Guide</h4>
                    <svg viewBox="0 0 900 680" style="max-width:100%;height:auto;">
                        <rect width="900" height="680" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Loop Control Statements</text>

                        <!-- BREAK section -->
                        <rect x="30" y="55" width="270" height="290" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="165" y="83" text-anchor="middle" fill="#ef4444" font-size="18" font-weight="bold">🛑 break</text>
                        <text x="165" y="103" text-anchor="middle" fill="#94a3b8" font-size="12">EXIT the loop immediately</text>

                        <!-- Break flowchart -->
                        <rect x="105" y="115" width="120" height="30" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="165" y="135" text-anchor="middle" fill="#f59e0b" font-size="11">Condition True?</text>

                        <line x1="165" y1="145" x2="165" y2="165" stroke="#10b981" stroke-width="2"/>
                        <rect x="105" y="165" width="120" height="25" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
                        <text x="165" y="182" text-anchor="middle" fill="#10b981" font-size="11">Run code...</text>

                        <line x1="165" y1="190" x2="165" y2="210" stroke="#ef4444" stroke-width="2"/>
                        <rect x="90" y="210" width="150" height="25" fill="#ef4444" stroke="#ef4444" stroke-width="2" rx="4"/>
                        <text x="165" y="227" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">if X: break 💥</text>

                        <line x1="165" y1="235" x2="165" y2="260" stroke="#ef4444" stroke-width="3" stroke-dasharray="5,3"/>
                        <rect x="105" y="260" width="120" height="25" fill="#0f172a" stroke="#ef4444" stroke-width="2" rx="4"/>
                        <text x="165" y="277" text-anchor="middle" fill="#ef4444" font-size="11">EXIT LOOP ❌</text>

                        <text x="50" y="305" fill="#e2e8f0" font-size="11" font-family="monospace">i = 0</text>
                        <text x="50" y="320" fill="#e2e8f0" font-size="11" font-family="monospace">while i &lt; 10:</text>
                        <text x="50" y="335" fill="#ef4444" font-size="11" font-family="monospace">    if i == 5: break</text>
                        <text x="50" y="350" fill="#94a3b8" font-size="10"># Output: 0,1,2,3,4 (stops at 5)</text>

                        <!-- CONTINUE section -->
                        <rect x="315" y="55" width="270" height="290" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="450" y="83" text-anchor="middle" fill="#f59e0b" font-size="18" font-weight="bold">⏭️ continue</text>
                        <text x="450" y="103" text-anchor="middle" fill="#94a3b8" font-size="12">SKIP rest, go to next iteration</text>

                        <!-- Continue flowchart -->
                        <rect x="390" y="115" width="120" height="30" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="450" y="135" text-anchor="middle" fill="#f59e0b" font-size="11">Condition True?</text>

                        <line x1="450" y1="145" x2="450" y2="165" stroke="#10b981" stroke-width="2"/>
                        <rect x="390" y="165" width="120" height="25" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
                        <text x="450" y="182" text-anchor="middle" fill="#10b981" font-size="11">Run code...</text>

                        <line x1="450" y1="190" x2="450" y2="210" stroke="#f59e0b" stroke-width="2"/>
                        <rect x="370" y="210" width="160" height="25" fill="#f59e0b" stroke="#f59e0b" stroke-width="2" rx="4"/>
                        <text x="450" y="227" text-anchor="middle" fill="#000" font-size="11" font-weight="bold">if X: continue ⏭️</text>

                        <path d="M 530 222 C 560 222, 560 130, 510 130" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#wArrowYellow)"/>
                        <text x="555" y="175" fill="#f59e0b" font-size="10">Skip to top!</text>

                        <text x="335" y="270" fill="#e2e8f0" font-size="11" font-family="monospace">i = 0</text>
                        <text x="335" y="285" fill="#e2e8f0" font-size="11" font-family="monospace">while i &lt; 5:</text>
                        <text x="335" y="300" fill="#e2e8f0" font-size="11" font-family="monospace">    i += 1</text>
                        <text x="335" y="315" fill="#f59e0b" font-size="11" font-family="monospace">    if i == 3: continue</text>
                        <text x="335" y="330" fill="#e2e8f0" font-size="11" font-family="monospace">    print(i)</text>
                        <text x="335" y="350" fill="#94a3b8" font-size="10"># Output: 1,2,4,5 (skips 3)</text>

                        <!-- PASS section -->
                        <rect x="600" y="55" width="270" height="290" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="735" y="83" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">⏸️ pass</text>
                        <text x="735" y="103" text-anchor="middle" fill="#94a3b8" font-size="12">DO NOTHING (placeholder)</text>

                        <!-- Pass flowchart -->
                        <rect x="675" y="115" width="120" height="30" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="735" y="135" text-anchor="middle" fill="#f59e0b" font-size="11">Condition True?</text>

                        <line x1="735" y1="145" x2="735" y2="165" stroke="#10b981" stroke-width="2"/>
                        <rect x="675" y="165" width="120" height="25" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
                        <text x="735" y="182" text-anchor="middle" fill="#10b981" font-size="11">Run code...</text>

                        <line x1="735" y1="190" x2="735" y2="210" stroke="#10b981" stroke-width="2"/>
                        <rect x="660" y="210" width="150" height="25" fill="#10b981" stroke="#10b981" stroke-width="2" rx="4"/>
                        <text x="735" y="227" text-anchor="middle" fill="#000" font-size="11" font-weight="bold">if X: pass ⏸️</text>

                        <line x1="735" y1="235" x2="735" y2="255" stroke="#10b981" stroke-width="2"/>
                        <rect x="675" y="255" width="120" height="25" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
                        <text x="735" y="272" text-anchor="middle" fill="#10b981" font-size="11">Continue running ✅</text>

                        <text x="620" y="300" fill="#e2e8f0" font-size="11" font-family="monospace">while True:</text>
                        <text x="620" y="315" fill="#10b981" font-size="11" font-family="monospace">    pass  # TODO later</text>
                        <text x="620" y="335" fill="#94a3b8" font-size="10"># Empty body placeholder</text>

                        <!-- Comparison table -->
                        <rect x="30" y="370" width="840" height="140" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="400" text-anchor="middle" fill="#818cf8" font-size="18" font-weight="bold">Quick Comparison</text>

                        <text x="60" y="428" fill="#ef4444" font-size="14" font-weight="bold">break</text>
                        <text x="160" y="428" fill="#e2e8f0" font-size="13">Exits the ENTIRE loop immediately. Code after loop runs next.</text>

                        <text x="60" y="458" fill="#f59e0b" font-size="14" font-weight="bold">continue</text>
                        <text x="160" y="458" fill="#e2e8f0" font-size="13">Skips the REST of the current iteration. Jumps back to condition check.</text>

                        <text x="60" y="488" fill="#10b981" font-size="14" font-weight="bold">pass</text>
                        <text x="160" y="488" fill="#e2e8f0" font-size="13">Does absolutely nothing. Used as placeholder for empty blocks.</text>

                        <!-- Real-world analogy -->
                        <rect x="30" y="525" width="840" height="140" fill="#1e293b" stroke="#ec4899" stroke-width="2" rx="10"/>
                        <text x="450" y="553" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">🏭 Leo's Factory Analogy</text>

                        <text x="60" y="580" fill="#ef4444" font-size="13" font-weight="bold">break =</text>
                        <text x="140" y="580" fill="#e2e8f0" font-size="12">"FIRE ALARM! Stop everything and evacuate!" (Exit assembly line)</text>

                        <text x="60" y="605" fill="#f59e0b" font-size="13" font-weight="bold">continue =</text>
                        <text x="160" y="605" fill="#e2e8f0" font-size="12">"This part is defective. Skip it, grab the next one." (Skip one robot)</text>

                        <text x="60" y="630" fill="#10b981" font-size="13" font-weight="bold">pass =</text>
                        <text x="140" y="630" fill="#e2e8f0" font-size="12">"Hmm, nothing to do at this station yet. Just move along." (Placeholder)</text>

                        <!-- Extra marker -->
                        <defs>
                            <marker id="wArrowYellow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                <polygon points="0 0, 10 3, 0 6" fill="#f59e0b"/>
                            </marker>
                        </defs>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>continue Pitfall – Watch the Counter Position!</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# ❌ INFINITE LOOP with continue!
i = 0
while i < 5:
    if i == 3:
        continue   # Jumps back to check, but i is STILL 3!
    print(i)
    i += 1         # This line NEVER runs when i == 3!
# i stays 3 forever → infinite loop! 😱

# ✅ FIXED – increment BEFORE continue
i = 0
while i < 5:
    i += 1          # Increment FIRST!
    if i == 3:
        continue    # Now i is already 4 on next check
    print(i)
# Output: 1, 2, 4, 5 (skips 3)

# 💡 RULE: When using continue in while loops,
# make sure you update the counter BEFORE the continue!</pre>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>break Only Exits ONE Level of Nesting!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# break only exits the INNERMOST loop!
outer = 0
while outer < 3:
    inner = 0
    while inner < 3:
        if inner == 1:
            break      # Only exits INNER loop!
        print(f"  outer={outer}, inner={inner}")
        inner += 1
    outer += 1
    # Outer loop CONTINUES even after inner break!

# Output:
# outer=0, inner=0
# outer=1, inner=0
# outer=2, inner=0

# To exit BOTH loops, use a flag:
found = False
outer = 0
while outer < 3 and not found:
    inner = 0
    while inner < 3:
        if some_condition:
            found = True
            break   # Exit inner
        inner += 1
    outer += 1
    # Outer loop checks 'found' flag!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BREAK, CONTINUE, PASS – LEO'S QUALITY CONTROL

print("=" * 65)
print("🎮 BREAK, CONTINUE, PASS DEMONSTRATION")
print("=" * 65)
print()

# BREAK – Stop when defective robot found
print("🛑 BREAK – Finding Defective Robot:")
robots = ["R-001", "R-002", "R-003-DEFECT", "R-004", "R-005"]
index = 0
while index < len(robots):
    robot = robots[index]
    if "DEFECT" in robot:
        print(f"   ⚠️ DEFECTIVE: {robot} – Stopping line!")
        break
    print(f"   ✅ {robot} passed inspection")
    index += 1
print(f"   Inspected {index} robots before stopping")
print()

# CONTINUE – Skip defective, keep going
print("⏭️ CONTINUE – Skip Defective Robots:")
quality_scores = [95, 88, 30, 92, 15, 87]
index = 0
good_count = 0
while index < len(quality_scores):
    score = quality_scores[index]
    index += 1  # Increment BEFORE continue!
    if score < 50:
        print(f"   ⏭️ Score {score}: SKIP (too low)")
        continue
    print(f"   ✅ Score {score}: Accepted")
    good_count += 1
print(f"   Good robots: {good_count}/{len(quality_scores)}")
print()

# PASS – Placeholder for future code
print("⏸️ PASS – Placeholder:")
mode = "testing"
while mode == "production":
    pass  # TODO: Add production logic later
print("   pass used as placeholder (loop didn't run)")
print()

# Combined example – Game login
print("🔐 COMBINED – Login System:")
passwords = ["wrong1", "wrong2", "secret123"]
attempt = 0
max_attempts = 5

while attempt < max_attempts:
    if attempt >= len(passwords):
        break
    password = passwords[attempt]
    attempt += 1
    
    if len(password) < 5:
        print(f"   Attempt {attempt}: Too short, skipping")
        continue
    
    if password == "secret123":
        print(f"   Attempt {attempt}: ✅ Login successful!")
        break
    else:
        print(f"   Attempt {attempt}: ❌ Wrong password")
else:
    print("   🔒 Account locked! Max attempts reached.")`,
                explanation: `🎮 <strong>Loop Control Mastered!</strong><br><br>

<strong>Three Keywords:</strong><br>
• <code>break</code> — exit the entire loop<br>
• <code>continue</code> — skip to next iteration<br>
• <code>pass</code> — do nothing (placeholder)<br><br>

<strong>Critical Rules:</strong><br>
• Update counter BEFORE continue!<br>
• break only exits ONE loop level!<br>
• while...else skipped on break!<br><br>

<strong>Leo's Rule:</strong><br>
"break for emergencies, continue for skipping, pass for planning!" 🏭`
            }
        },

        // ─── SECTION 4: COMMON WHILE LOOP USE CASES ──────────────
        {
            id: "while-use-cases",
            title: "🌍 Real-World While Loop Use Cases",
            content: `
                <h3>🌍 Real-World While Loop Patterns</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    While loops shine in specific scenarios: input validation, 
                    game loops, menu systems, data processing, and mathematical computations.
                    Let's explore each with real examples!
                </p>

                <div class="visual-container">
                    <h4>🌍 Where While Loops Are Used in the Real World</h4>
                    <svg viewBox="0 0 900 520" style="max-width:100%;height:auto;">
                        <rect width="900" height="520" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Real-World While Loop Applications</text>

                        <!-- Use case 1: Input validation -->
                        <rect x="30" y="55" width="260" height="120" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="160" y="80" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">📋 Input Validation</text>
                        <text x="50" y="100" fill="#e2e8f0" font-size="11" font-family="monospace">while not valid_input:</text>
                        <text x="50" y="115" fill="#e2e8f0" font-size="11" font-family="monospace">    data = input("Enter:")</text>
                        <text x="50" y="130" fill="#e2e8f0" font-size="11" font-family="monospace">    valid_input = check(data)</text>
                        <text x="50" y="165" fill="#94a3b8" font-size="10">Keep asking until valid data</text>

                        <!-- Use case 2: Game loops -->
                        <rect x="320" y="55" width="260" height="120" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="450" y="80" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">🎮 Game Loops</text>
                        <text x="340" y="100" fill="#e2e8f0" font-size="11" font-family="monospace">while game_active:</text>
                        <text x="340" y="115" fill="#e2e8f0" font-size="11" font-family="monospace">    get_input()</text>
                        <text x="340" y="130" fill="#e2e8f0" font-size="11" font-family="monospace">    update_state()</text>
                        <text x="340" y="145" fill="#e2e8f0" font-size="11" font-family="monospace">    render()</text>
                        <text x="340" y="165" fill="#94a3b8" font-size="10">Run until player quits/dies</text>

                        <!-- Use case 3: Menu systems -->
                        <rect x="610" y="55" width="260" height="120" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="740" y="80" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">📜 Menu Systems</text>
                        <text x="630" y="100" fill="#e2e8f0" font-size="11" font-family="monospace">while choice != "exit":</text>
                        <text x="630" y="115" fill="#e2e8f0" font-size="11" font-family="monospace">    show_menu()</text>
                        <text x="630" y="130" fill="#e2e8f0" font-size="11" font-family="monospace">    choice = get_choice()</text>
                        <text x="630" y="145" fill="#e2e8f0" font-size="11" font-family="monospace">    execute(choice)</text>
                        <text x="630" y="165" fill="#94a3b8" font-size="10">Keep showing menu until exit</text>

                        <!-- Use case 4: Data processing -->
                        <rect x="30" y="195" width="260" height="120" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="160" y="220" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">📊 Data Processing</text>
                        <text x="50" y="240" fill="#e2e8f0" font-size="11" font-family="monospace">while has_more_data:</text>
                        <text x="50" y="255" fill="#e2e8f0" font-size="11" font-family="monospace">    chunk = read_chunk()</text>
                        <text x="50" y="270" fill="#e2e8f0" font-size="11" font-family="monospace">    process(chunk)</text>
                        <text x="50" y="285" fill="#e2e8f0" font-size="11" font-family="monospace">    save(results)</text>
                        <text x="50" y="305" fill="#94a3b8" font-size="10">Process data in batches</text>

                        <!-- Use case 5: Math -->
                        <rect x="320" y="195" width="260" height="120" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="450" y="220" text-anchor="middle" fill="#8b5cf6" font-size="15" font-weight="bold">🔢 Math Algorithms</text>
                        <text x="340" y="240" fill="#e2e8f0" font-size="11" font-family="monospace">while error > tolerance:</text>
                        <text x="340" y="255" fill="#e2e8f0" font-size="11" font-family="monospace">    guess = improve(guess)</text>
                        <text x="340" y="270" fill="#e2e8f0" font-size="11" font-family="monospace">    error = check(guess)</text>
                        <text x="340" y="305" fill="#94a3b8" font-size="10">Iterate until precise enough</text>

                        <!-- Use case 6: Networking -->
                        <rect x="610" y="195" width="260" height="120" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="740" y="220" text-anchor="middle" fill="#06b6d4" font-size="15" font-weight="bold">🌐 Network / Retry</text>
                        <text x="630" y="240" fill="#e2e8f0" font-size="11" font-family="monospace">while not connected:</text>
                        <text x="630" y="255" fill="#e2e8f0" font-size="11" font-family="monospace">    try_connect()</text>
                        <text x="630" y="270" fill="#e2e8f0" font-size="11" font-family="monospace">    attempts += 1</text>
                        <text x="630" y="285" fill="#e2e8f0" font-size="11" font-family="monospace">    if attempts > 5: break</text>
                        <text x="630" y="305" fill="#94a3b8" font-size="10">Retry with max attempts</text>

                        <!-- Summary -->
                        <rect x="30" y="340" width="840" height="165" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="368" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">🧠 When to Choose while Over for</text>

                        <text x="60" y="395" fill="#10b981" font-size="13" font-weight="bold">Use while when:</text>
                        <text x="60" y="415" fill="#e2e8f0" font-size="12">• You don't know how many iterations in advance</text>
                        <text x="60" y="435" fill="#e2e8f0" font-size="12">• Loop depends on user input or external events</text>
                        <text x="60" y="455" fill="#e2e8f0" font-size="12">• You need a game/server loop that runs "forever"</text>
                        <text x="60" y="475" fill="#e2e8f0" font-size="12">• The exit condition isn't based on a counter</text>

                        <text x="480" y="395" fill="#ef4444" font-size="13" font-weight="bold">Use for when:</text>
                        <text x="480" y="415" fill="#e2e8f0" font-size="12">• Iterating over a list, string, dict, range</text>
                        <text x="480" y="435" fill="#e2e8f0" font-size="12">• You know the exact number of iterations</text>
                        <text x="480" y="455" fill="#e2e8f0" font-size="12">• Processing each item in a collection</text>
                        <text x="480" y="475" fill="#e2e8f0" font-size="12">• Most "for each" situations</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        🏭 Leo's Factory Patterns – Complete Examples
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Input Validation (Keep Asking Until Valid)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Keep asking until user gives a number between 1-10
while True:
    try:
        num = int(input("Enter 1-10: "))
        if 1 <= num <= 10:
            break
        print("Out of range! Try again.")
    except ValueError:
        print("Not a number! Try again.")

print(f"You chose: {num}")

# Pattern: while True + validation + break</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Countdown Timer</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Countdown from 10 to 1
countdown = 10
while countdown > 0:
    print(f"{countdown}...")
    countdown -= 1
print("🚀 Liftoff!")

# Pattern: Decrementing counter</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Number Guessing Game</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
import random
secret = random.randint(1, 100)
attempts = 0

while True:
    guess = int(input("Guess (1-100): "))
    attempts += 1
    
    if guess < secret:
        print("Too low!")
    elif guess > secret:
        print("Too high!")
    else:
        print(f"Correct! {attempts} attempts!")
        break

# Pattern: while True + multiple exit conditions</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Accumulator Pattern</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Sum numbers until user enters 0
total = 0
count = 0
num = -1  # Initialize to enter loop

while num != 0:
    num = int(input("Enter number (0 to stop): "))
    total += num
    if num != 0:
        count += 1

print(f"Sum: {total}, Count: {count}")
if count > 0:
    print(f"Average: {total / count}")

# Pattern: Sentinel value (0) stops the loop</pre>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Power of Two Idiom – while for Math</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Find largest power of 2 ≤ n
n = 100
power = 1
while power * 2 <= n:
    power *= 2
print(f"Largest power of 2 ≤ {n}: {power}")  # 64

# Digit extraction
number = 12345
while number > 0:
    digit = number % 10
    print(digit, end=" ")  # 5 4 3 2 1
    number //= 10

# GCD (Euclidean Algorithm)
a, b = 48, 18
while b != 0:
    a, b = b, a % b
print(f"GCD: {a}")  # 6</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# REAL-WORLD WHILE LOOP USE CASES

print("=" * 65)
print("🌍 REAL-WORLD WHILE LOOP PATTERNS")
print("=" * 65)
print()

# 1. Countdown
print("1. COUNTDOWN:")
countdown = 5
while countdown > 0:
    print(f"   {countdown}...")
    countdown -= 1
print("   🚀 Liftoff!")
print()

# 2. Accumulator Pattern
print("2. ACCUMULATOR – Sum Until Target:")
total = 0
num = 1
while total < 100:
    total += num
    num += 1
print(f"   Sum of 1 to {num-1} = {total}")
print(f"   (First sum >= 100)")
print()

# 3. Digit Processing
print("3. DIGIT EXTRACTION:")
number = 98765
original = number
digits = []
while number > 0:
    digit = number % 10
    digits.append(digit)
    number //= 10
print(f"   Number: {original}")
print(f"   Digits (reversed): {digits}")
print(f"   Sum of digits: {sum(digits)}")
print()

# 4. GCD (Euclidean Algorithm)
print("4. GCD ALGORITHM:")
a, b = 48, 18
orig_a, orig_b = a, b
steps = 0
while b != 0:
    steps += 1
    print(f"   Step {steps}: gcd({a}, {b})")
    a, b = b, a % b
print(f"   GCD({orig_a}, {orig_b}) = {a}")
print()

# 5. Power of 2
print("5. LARGEST POWER OF 2:")
n = 1000
power = 1
while power * 2 <= n:
    power *= 2
print(f"   Largest power of 2 <= {n}: {power}")
print()

# 6. Simulated retry pattern
print("6. RETRY PATTERN:")
attempts = 0
max_attempts = 3
success = False

while attempts < max_attempts and not success:
    attempts += 1
    # Simulate: succeeds on 3rd attempt
    if attempts == 3:
        success = True
        print(f"   Attempt {attempts}: ✅ Connected!")
    else:
        print(f"   Attempt {attempts}: ❌ Failed, retrying...")

if not success:
    print("   🔒 All attempts failed!")`,
                explanation: `🌍 <strong>Real-World Patterns Mastered!</strong><br><br>

<strong>Key Patterns:</strong><br>
• Countdown — decrement until 0<br>
• Accumulator — sum/collect until target<br>
• Digit extraction — number processing<br>
• Math algorithms — GCD, powers<br>
• Retry logic — try until success or max<br><br>

<strong>When to Use while:</strong><br>
• Unknown iterations<br>
• User/event driven<br>
• Condition-based stopping<br><br>

<strong>Leo's Rule:</strong><br>
"If you don't know WHEN to stop, use while!" 🏭`
            }
        },

        // ─── SECTION 5: NESTED WHILE & ADVANCED PATTERNS ─────────
        {
            id: "nested-advanced-while",
            title: "🔬 Nested Loops & Advanced Patterns",
            content: `
                <h3>🔬 Nested While Loops & Advanced Patterns</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Nested while loops run a loop INSIDE another loop. This is powerful for
                    grids, matrices, multi-level menus, and complex simulations!
                </p>

                <div class="visual-container">
                    <h4>🔬 How Nested While Loops Work</h4>
                    <svg viewBox="0 0 900 540" style="max-width:100%;height:auto;">
                        <rect width="900" height="540" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Nested While Loop – Execution Flow</text>

                        <!-- Outer loop box -->
                        <rect x="50" y="55" width="500" height="350" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10" opacity="0.7"/>
                        <text x="300" y="80" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">OUTER LOOP: while row &lt; 3</text>

                        <!-- Inner loop box -->
                        <rect x="100" y="95" width="400" height="210" fill="#0f172a" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="300" y="120" text-anchor="middle" fill="#10b981" font-size="14" font-weight="bold">INNER LOOP: while col &lt; 4</text>

                        <!-- Inner iterations -->
                        <rect x="130" y="135" width="80" height="35" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="5"/>
                        <text x="170" y="157" text-anchor="middle" fill="#10b981" font-size="11">col=0</text>

                        <text x="220" y="157" fill="#818cf8" font-size="12">→</text>

                        <rect x="235" y="135" width="80" height="35" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="5"/>
                        <text x="275" y="157" text-anchor="middle" fill="#10b981" font-size="11">col=1</text>

                        <text x="325" y="157" fill="#818cf8" font-size="12">→</text>

                        <rect x="340" y="135" width="80" height="35" fill="#1e293b" stroke="#10b981" stroke-width="2" rx="5"/>
                        <text x="380" y="157" text-anchor="middle" fill="#10b981" font-size="11">col=2</text>

                        <text x="430" y="157" fill="#818cf8" font-size="12">→</text>

                        <rect x="445" y="135" width="35" height="35" fill="#1e293b" stroke="#ef4444" stroke-width="2" rx="5"/>
                        <text x="462" y="157" text-anchor="middle" fill="#ef4444" font-size="10">Exit</text>

                        <!-- Row labels -->
                        <text x="80" y="190" fill="#3b82f6" font-size="13" font-weight="bold">row=0:</text>
                        <text x="160" y="190" fill="#e2e8f0" font-size="12">(0,0)  (0,1)  (0,2)  (0,3)  → inner done, col reset</text>

                        <text x="80" y="215" fill="#3b82f6" font-size="13" font-weight="bold">row=1:</text>
                        <text x="160" y="215" fill="#e2e8f0" font-size="12">(1,0)  (1,1)  (1,2)  (1,3)  → inner done, col reset</text>

                        <text x="80" y="240" fill="#3b82f6" font-size="13" font-weight="bold">row=2:</text>
                        <text x="160" y="240" fill="#e2e8f0" font-size="12">(2,0)  (2,1)  (2,2)  (2,3)  → inner done, col reset</text>

                        <text x="80" y="270" fill="#f59e0b" font-size="13" font-weight="bold">Total iterations:</text>
                        <text x="230" y="270" fill="#f59e0b" font-size="12">3 rows × 4 cols = 12 total!</text>

                        <text x="80" y="295" fill="#ef4444" font-size="13" font-weight="bold">row=3:</text>
                        <text x="160" y="295" fill="#ef4444" font-size="12">3 &lt; 3 is False → EXIT outer loop</text>

                        <!-- Code -->
                        <rect x="580" y="55" width="290" height="230" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="725" y="80" text-anchor="middle" fill="#818cf8" font-size="14" font-weight="bold">Python Code</text>
                        <text x="600" y="105" fill="#e2e8f0" font-size="12" font-family="monospace">row = 0</text>
                        <text x="600" y="125" fill="#3b82f6" font-size="12" font-family="monospace">while row &lt; 3:</text>
                        <text x="620" y="145" fill="#e2e8f0" font-size="12" font-family="monospace">col = 0</text>
                        <text x="620" y="165" fill="#10b981" font-size="12" font-family="monospace">while col &lt; 4:</text>
                        <text x="640" y="185" fill="#e2e8f0" font-size="12" font-family="monospace">print(row,col)</text>
                        <text x="640" y="205" fill="#e2e8f0" font-size="12" font-family="monospace">col += 1</text>
                        <text x="620" y="230" fill="#e2e8f0" font-size="12" font-family="monospace">row += 1</text>
                        <text x="600" y="255" fill="#ef4444" font-size="11" font-weight="bold">⚠️ col = 0 INSIDE outer!</text>
                        <text x="600" y="273" fill="#94a3b8" font-size="11">Must reset inner counter!</text>

                        <!-- Memory warning -->
                        <rect x="50" y="420" width="820" height="105" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="10"/>
                        <text x="450" y="448" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">⚠️ Nested Loop Pitfalls</text>

                        <text x="80" y="475" fill="#ef4444" font-size="13" font-weight="bold">1. Forgetting to reset inner counter:</text>
                        <text x="370" y="475" fill="#e2e8f0" font-size="12">col = 0 must be INSIDE outer loop, not before it!</text>

                        <text x="80" y="500" fill="#ef4444" font-size="13" font-weight="bold">2. Performance:</text>
                        <text x="200" y="500" fill="#e2e8f0" font-size="12">1000 × 1000 = 1,000,000 iterations! Be careful with nested loops.</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        🎯 Advanced While Loop Patterns
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Two-Pointer Technique</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Check if a string is a palindrome
text = "racecar"
left = 0
right = len(text) - 1

is_palindrome = True
while left < right:
    if text[left] != text[right]:
        is_palindrome = False
        break
    left += 1
    right -= 1

print(f"'{text}' is palindrome: {is_palindrome}")
# Two pointers moving toward each other!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Convergence Pattern</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Newton's method for square root
def sqrt_newton(n, tolerance=0.0001):
    guess = n / 2
    while abs(guess * guess - n) > tolerance:
        guess = (guess + n / guess) / 2
    return guess

print(sqrt_newton(16))  # 4.0
# Loop converges to answer!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">State Machine Pattern</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Simple text parser using state machine
state = "start"
text = "Hello 123 World"
index = 0
words = []
current = ""

while index < len(text):
    char = text[index]
    
    if state == "start":
        if char.isalpha():
            state = "word"
            current = char
    elif state == "word":
        if char.isalpha():
            current += char
        else:
            words.append(current)
            state = "start"
    
    index += 1

if current:
    words.append(current)
print(words)  # ['Hello', 'World']</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Performance: while vs for – Speed Considerations</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# ❌ SLOW – while loop for iteration (manual counting)
i = 0
total = 0
while i < 1000000:
    total += i
    i += 1
# Slower because Python manages the counter manually

# ✅ FASTER – for loop with range (optimized in C)
total = 0
for i in range(1000000):
    total += i
# Python's range() is implemented in C → much faster!

# ✅ FASTEST – built-in function
total = sum(range(1000000))
# Python built-ins are optimized!

# RULE: Use while only when for won't work.
# If you CAN use for, use for. It's usually faster!</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# NESTED LOOPS & ADVANCED PATTERNS

print("=" * 65)
print("🔬 NESTED & ADVANCED WHILE PATTERNS")
print("=" * 65)
print()

# Nested while – Grid pattern
print("1. NESTED WHILE – GRID:")
row = 0
while row < 3:
    col = 0
    line = "   "
    while col < 5:
        line += "⬜ "
        col += 1
    print(f"   Row {row}: {line}")
    row += 1
print()

# Nested while – Multiplication table
print("2. MULTIPLICATION TABLE:")
i = 1
while i <= 4:
    j = 1
    line = "   "
    while j <= 4:
        line += f"{i*j:4}"
        j += 1
    print(line)
    i += 1
print()

# Two-pointer: Palindrome check
print("3. TWO-POINTER – PALINDROME:")
words = ["racecar", "hello", "madam", "python"]
for word in words:
    left = 0
    right = len(word) - 1
    is_palindrome = True
    while left < right:
        if word[left] != word[right]:
            is_palindrome = False
            break
        left += 1
        right -= 1
    status = "✅" if is_palindrome else "❌"
    print(f"   {status} '{word}'")
print()

# Convergence: Square root
print("4. CONVERGENCE – SQUARE ROOT:")
def my_sqrt(n):
    guess = n / 2
    iterations = 0
    while abs(guess * guess - n) > 0.0001:
        guess = (guess + n / guess) / 2
        iterations += 1
    return guess, iterations

for num in [16, 25, 100, 2]:
    result, iters = my_sqrt(num)
    print(f"   sqrt({num}) = {result:.4f} ({iters} iterations)")
print()

# Collatz conjecture
print("5. COLLATZ SEQUENCE:")
n = 27
steps = 0
sequence = [n]
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    sequence.append(n)
    steps += 1
print(f"   Start: 27, Steps to reach 1: {steps}")
print(f"   Max value: {max(sequence)}")
print(f"   First 10: {sequence[:10]}...")`,
                explanation: `🔬 <strong>Advanced Patterns Mastered!</strong><br><br>

<strong>Nested Loops:</strong><br>
• Reset inner counter inside outer loop!<br>
• Total iterations = outer × inner<br>
• Watch performance with large values<br><br>

<strong>Advanced Patterns:</strong><br>
• Two-pointer technique<br>
• Convergence (Newton's method)<br>
• State machines<br>
• Mathematical sequences<br><br>

<strong>Leo's Rule:</strong><br>
"Use for when you can, while when you must!" 🏭`
            }
        },

        // ─── SECTION 6: PITFALLS & BEST PRACTICES ────────────────
        {
            id: "while-pitfalls-best-practices",
            title: "🎯 Common Pitfalls & Best Practices",
            content: `
                <h3>🎯 While Loop Pitfalls & Best Practices</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    While loops are powerful but dangerous! Learn the most common mistakes
                    and how to write safe, efficient, readable while loops.
                </p>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Top 10 While Loop Mistakes</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# 1. INFINITE LOOP – forgetting to update counter
count = 0
while count < 10:
    print(count)
    # ❌ Missing count += 1!

# 2. OFF-BY-ONE ERROR
count = 1
while count < 10:     # Runs 9 times (1-9), not 10!
    count += 1
# ✅ Use count <= 10 for 10 iterations

# 3. WRONG OPERATOR – condition never False
x = 10
while x > 0:
    x += 1   # ❌ x gets BIGGER, not smaller!

# 4. CONTINUE WITHOUT UPDATE
i = 0
while i < 5:
    if i == 3:
        continue  # ❌ i never changes! Infinite loop!
    i += 1

# 5. MODIFYING LIST WHILE ITERATING
items = [1, 2, 3, 4, 5]
i = 0
while i < len(items):
    if items[i] == 3:
        items.remove(3)  # ❌ Shifts indices! May skip items
    i += 1

# 6. FLOATING POINT COMPARISON
x = 0.0
while x != 1.0:       # ❌ May never be exactly 1.0!
    x += 0.1
# ✅ Use: while x < 1.0 or abs(x - 1.0) > 0.0001

# 7. UNNECESSARY WHILE (use for instead)
i = 0
while i < len(my_list):  # ❌ Use for instead!
    print(my_list[i])
    i += 1
# ✅ for item in my_list: print(item)

# 8. TOO MANY NESTED WHILE LOOPS
while a:           # ❌ 3+ nested while = confusing
    while b:
        while c:
            # Too deep!

# 9. NO SAFETY EXIT for while True
while True:
    do_something()
    # ❌ No break condition = runs forever!

# 10. BOOLEAN CONDITION BUG
found = False
while not found:
    result = search()
    if result:
        found == True  # ❌ Comparison, not assignment!
        # ✅ Use: found = True</pre>
                    </div>
                </div>

                <div class="visual-container">
                    <h4>🧠 Memory Impact of While Loops</h4>
                    <svg viewBox="0 0 900 380" style="max-width:100%;height:auto;">
                        <rect width="900" height="380" fill="#0f172a"/>
                        <text x="450" y="34" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">While Loop Memory Behavior</text>

                        <!-- Good example -->
                        <rect x="30" y="55" width="410" height="200" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="235" y="83" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">✅ Memory-Efficient Loop</text>

                        <text x="50" y="110" fill="#e2e8f0" font-size="12" font-family="monospace">total = 0</text>
                        <text x="50" y="128" fill="#e2e8f0" font-size="12" font-family="monospace">count = 0</text>
                        <text x="50" y="146" fill="#e2e8f0" font-size="12" font-family="monospace">while count &lt; 1000000:</text>
                        <text x="50" y="164" fill="#e2e8f0" font-size="12" font-family="monospace">    total += count</text>
                        <text x="50" y="182" fill="#e2e8f0" font-size="12" font-family="monospace">    count += 1</text>

                        <text x="50" y="210" fill="#10b981" font-size="12" font-weight="bold">Memory: Only 2 variables!</text>
                        <text x="50" y="228" fill="#94a3b8" font-size="11">total and count stay in memory</text>
                        <text x="50" y="243" fill="#94a3b8" font-size="11">No list created, O(1) space</text>

                        <!-- Bad example -->
                        <rect x="460" y="55" width="410" height="200" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="665" y="83" text-anchor="middle" fill="#ef4444" font-size="16" font-weight="bold">❌ Memory-Wasteful Loop</text>

                        <text x="480" y="110" fill="#e2e8f0" font-size="12" font-family="monospace">numbers = []</text>
                        <text x="480" y="128" fill="#e2e8f0" font-size="12" font-family="monospace">count = 0</text>
                        <text x="480" y="146" fill="#e2e8f0" font-size="12" font-family="monospace">while count &lt; 1000000:</text>
                        <text x="480" y="164" fill="#e2e8f0" font-size="12" font-family="monospace">    numbers.append(count)</text>
                        <text x="480" y="182" fill="#e2e8f0" font-size="12" font-family="monospace">    count += 1</text>

                        <text x="480" y="210" fill="#ef4444" font-size="12" font-weight="bold">Memory: 1 million items in list!</text>
                        <text x="480" y="228" fill="#94a3b8" font-size="11">List grows every iteration</text>
                        <text x="480" y="243" fill="#94a3b8" font-size="11">O(n) space – could crash with big n!</text>

                        <!-- Tips -->
                        <rect x="30" y="275" width="840" height="90" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="10"/>
                        <text x="450" y="303" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">💡 Memory Tips for While Loops</text>
                        <text x="60" y="328" fill="#e2e8f0" font-size="12">• Only store what you need – accumulate instead of collecting</text>
                        <text x="60" y="348" fill="#e2e8f0" font-size="12">• Variables inside loop body are reused (not stacked) each iteration</text>
                        <text x="500" y="328" fill="#e2e8f0" font-size="12">• Loop variable persists after loop ends</text>
                        <text x="500" y="348" fill="#e2e8f0" font-size="12">• Appending to lists in loops → watch memory!</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">✅</div>
                    <div class="box-content">
                        <h4>Pythonic Best Practices for While Loops</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# 1. ALWAYS add a safety counter to while True
MAX_ITERATIONS = 10000
count = 0
while True:
    count += 1
    if count > MAX_ITERATIONS:
        print("Safety limit reached!")
        break
    # ... your logic here

# 2. Prefer for over while when possible
# ❌ Unpythonic
i = 0
while i < len(items):
    process(items[i])
    i += 1

# ✅ Pythonic
for item in items:
    process(item)

# 3. Use walrus operator for clean while (Python 3.8+)
# ❌ Old way
line = input()
while line != "quit":
    process(line)
    line = input()

# ✅ New way with :=
while (line := input()) != "quit":
    process(line)

# 4. Use descriptive flag names
# ❌ Unclear
while flag:
    
# ✅ Clear
while server_is_running:
while user_not_found:
while data_available:

# 5. Keep loop body short (extract functions)
# ❌ Long loop body
while condition:
    # 50 lines of code...
    
# ✅ Extract to functions
while condition:
    data = fetch_data()
    result = process(data)
    save(result)</pre>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        📋 While Loop Debugging Checklist
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Check Initialization</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Is the variable initialized BEFORE the loop?
count = 0          # ✅ Initialized
while count < 10:  # Uses count
    count += 1

# ❌ NameError!
while count < 10:  # count not defined yet!
    count += 1</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Check Termination</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Ask: "Will the condition EVENTUALLY become False?"
# Add debug prints to check:
while count < 10:
    print(f"DEBUG: count = {count}")  # Track the value!
    count += 1
# If count never changes → infinite loop!</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Check Boundaries</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Off-by-one: does it run the right number of times?
count = 0
while count < 5:    # Runs 5 times: 0,1,2,3,4
    count += 1

count = 1
while count <= 5:   # Runs 5 times: 1,2,3,4,5
    count += 1

# Test with edge cases: 0, 1, empty list, None</pre>
                        </div>
                    </div>
                </div>

                <div class="tip-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Leo's Golden Rules for While Loops</h4>
                        <p style="font-size:15px;line-height:1.8;">
                            <strong>1. Initialize before:</strong> Set your loop variable before the while<br>
                            <strong>2. Ensure termination:</strong> Something in the body MUST change the condition<br>
                            <strong>3. Use for when you can:</strong> while is for unknown iterations only<br>
                            <strong>4. Add safety limits:</strong> while True loops need a max iteration guard<br>
                            <strong>5. Update before continue:</strong> Counter changes BEFORE the continue statement<br>
                            <strong>6. Keep it simple:</strong> Max 2 levels of nesting<br>
                            <strong>7. Debug with prints:</strong> Print the loop variable each iteration<br>
                            <strong>8. Name flags clearly:</strong> is_running, has_data, not_found
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BEST PRACTICES – CLEAN WHILE LOOP CODE

print("=" * 65)
print("🎯 WHILE LOOP BEST PRACTICES")
print("=" * 65)
print()

# 1. Safety counter
print("1. SAFETY COUNTER:")
MAX_ITERS = 100
count = 0
target = 42
value = 1

while value != target:
    count += 1
    value = (value * 3 + 7) % 100
    if count > MAX_ITERS:
        print(f"   ⚠️ Safety limit ({MAX_ITERS}) reached!")
        break
else:
    print(f"   ✅ Found {target} after {count} iterations")
print()

# 2. Clean flag-controlled loop
print("2. CLEAN FLAG LOOP:")
inventory = ["iron", "copper", "gold", "iron", "silver"]
looking_for = "gold"
found = False
index = 0

while index < len(inventory) and not found:
    if inventory[index] == looking_for:
        found = True
        print(f"   ✅ Found '{looking_for}' at index {index}")
    index += 1

if not found:
    print(f"   ❌ '{looking_for}' not in inventory")
print()

# 3. Accumulator with early exit
print("3. ACCUMULATOR WITH EXIT:")
budget = 100
prices = [15, 25, 30, 20, 45, 10]
cart = []
index = 0
spent = 0

while index < len(prices) and spent + prices[index] <= budget:
    price = prices[index]
    cart.append(price)
    spent += price
    print(f"   Added item \${price} (total: \${spent})")
    index += 1

print(f"   Cart: {cart}, Total: \${spent}, Remaining: \${budget - spent}")
print()

# 4. Debugging technique
print("4. DEBUG TRACING:")
n = 7
steps = 0
print(f"   Collatz for n={n}:")
while n != 1:
    steps += 1
    old_n = n
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    print(f"   Step {steps}: {old_n} → {n}")
print(f"   Reached 1 in {steps} steps!")
print()

# 5. while...else for search
print("5. WHILE...ELSE FOR SEARCH:")
primes = [2, 3, 5, 7, 11, 13]
target = 8
idx = 0
while idx < len(primes):
    if primes[idx] == target:
        print(f"   ✅ {target} found at index {idx}")
        break
    idx += 1
else:
    print(f"   ❌ {target} is not in the prime list")`,
                explanation: `🎯 <strong>Best Practices Mastered!</strong><br><br>

<strong>Key Takeaways:</strong><br>
• Always add safety counters to while True<br>
• Use descriptive flag names<br>
• Accumulate instead of collecting when possible<br>
• Debug with print traces<br>
• Use while...else for search patterns<br><br>

<strong>Debugging Checklist:</strong><br>
✅ Variable initialized?<br>
✅ Condition can become False?<br>
✅ Counter updated correctly?<br>
✅ Edge cases tested?<br><br>

<strong>Leo's Wisdom:</strong><br>
"A while loop without an exit is a factory without a door!" 🏭`
            }
        },

    ], // end sections

    practiceExercises: [
        {
            id: "wex1", difficulty: "Easy",
            title: "Exercise 1: Count to 10",
            description: "Use a while loop to print numbers 1 to 10",
            starterCode: `# Print numbers 1 to 10 using a while loop
count = 1

# Your code here
`,
            solution: `count = 1

while count <= 10:
    print(f"Number: \${count}")
    count += 1

print(f"Done! Counted to \${count - 1}")`,
            explanation: "The basic counter while loop! Initialize, check condition, increment inside the body."
        },
        {
            id: "wex2", difficulty: "Easy",
            title: "Exercise 2: Countdown",
            description: "Count down from 10 to 1, then print 'Liftoff!'",
            starterCode: `# Countdown from 10 to 1, then print "Liftoff!"
countdown = 10

# Your code here
`,
            solution: `countdown = 10

while countdown > 0:
    print(f"\${countdown}...")
    countdown -= 1

print("🚀 Liftoff!")`,
            explanation: "Decrementing while loop! The counter goes DOWN each iteration until it reaches 0."
        },
        {
            id: "wex3", difficulty: "Easy",
            title: "Exercise 3: Sum of Numbers",
            description: "Calculate the sum of numbers from 1 to 100",
            starterCode: `# Calculate sum of 1 + 2 + 3 + ... + 100
total = 0
num = 1

# Your code here
`,
            solution: `total = 0
num = 1

while num <= 100:
    total += num
    num += 1

print(f"Sum of 1 to 100 = \${total}")
print(f"Verification: \${100 * 101 // 2}")`,
            explanation: "The accumulator pattern! Keep adding to total while the counter hasn't reached the limit."
        },
        {
            id: "wex4", difficulty: "Easy",
            title: "Exercise 4: Even Numbers",
            description: "Print all even numbers from 2 to 20",
            starterCode: `# Print even numbers from 2 to 20
num = 2

# Your code here
`,
            solution: `num = 2

while num <= 20:
    print(f"\${num}", end="  ")
    num += 2

print()
print("All even numbers printed!")`,
            explanation: "Increment by 2 instead of 1 to get even numbers! Step size can be any value."
        },
        {
            id: "wex5", difficulty: "Easy",
            title: "Exercise 5: while with break",
            description: "Find the first number divisible by 7 in a range",
            starterCode: `# Find first number > 50 that is divisible by 7
num = 51

# Use while with break
`,
            solution: `num = 51

while num <= 100:
    if num % 7 == 0:
        print(f"Found it! \${num} is divisible by 7")
        break
    num += 1
else:
    print("No number found in range!")`,
            explanation: "Using break to exit when we find what we're looking for. The else clause confirms if we found it."
        },
        {
            id: "wex6", difficulty: "Easy",
            title: "Exercise 6: while with continue",
            description: "Print numbers 1-10 but skip multiples of 3",
            starterCode: `# Print 1-10 but skip multiples of 3
num = 0

# Use while with continue
`,
            solution: `num = 0

while num < 10:
    num += 1  # Increment FIRST (before continue)!
    if num % 3 == 0:
        continue
    print(f"\${num}", end="  ")

print()
print("Skipped: 3, 6, 9")`,
            explanation: "continue skips the rest of the body. CRITICAL: increment BEFORE continue to avoid infinite loop!"
        },
        {
            id: "wex7", difficulty: "Medium",
            title: "Exercise 7: Password Validator",
            description: "Keep asking for password until valid (3 attempts max)",
            starterCode: `# Simulate password checking with 3 max attempts
correct_password = "python123"
passwords_to_try = ["abc", "hello", "python123"]
attempt = 0
max_attempts = 3

# Your code here
`,
            solution: `correct_password = "python123"
passwords_to_try = ["abc", "hello", "python123"]
attempt = 0
max_attempts = 3
logged_in = False

while attempt < max_attempts:
    password = passwords_to_try[attempt]
    attempt += 1
    
    if password == correct_password:
        print(f"Attempt \${attempt}: ✅ Login successful!")
        logged_in = True
        break
    else:
        remaining = max_attempts - attempt
        print(f"Attempt \${attempt}: ❌ Wrong password. \${remaining} tries left.")

if not logged_in:
    print("🔒 Account locked!")`,
            explanation: "Combines counter-controlled loop with break on success. Real-world login pattern!"
        },
        {
            id: "wex8", difficulty: "Medium",
            title: "Exercise 8: Digit Sum",
            description: "Calculate the sum of digits of a number using while",
            starterCode: `# Find sum of digits: 12345 → 1+2+3+4+5 = 15
number = 12345

# Your code here (use % and //)
`,
            solution: `number = 12345
original = number
digit_sum = 0

while number > 0:
    digit = number % 10
    digit_sum += digit
    print(f"  Extracted digit: \${digit}, Running sum: \${digit_sum}")
    number //= 10

print(f"Sum of digits of \${original} = \${digit_sum}")`,
            explanation: "% 10 gets the last digit, // 10 removes it. Classic digit extraction with while!"
        },
        {
            id: "wex9", difficulty: "Medium",
            title: "Exercise 9: Fibonacci Sequence",
            description: "Generate Fibonacci numbers up to 100",
            starterCode: `# Generate Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, ...
# Stop when number exceeds 100

# Your code here
`,
            solution: `a, b = 0, 1
sequence = []

while a <= 100:
    sequence.append(a)
    a, b = b, a + b

print("Fibonacci numbers up to 100:")
print(sequence)
print(f"Count: \${len(sequence)} numbers")`,
            explanation: "Fibonacci uses two variables swapped each iteration. The simultaneous assignment a, b = b, a+b is key!"
        },
        {
            id: "wex10", difficulty: "Medium",
            title: "Exercise 10: Number Guessing Game",
            description: "Build a number guessing game with hints",
            starterCode: `# Number guessing game (simulated guesses)
import random
secret = 42
guesses = [20, 55, 38, 42]
index = 0

# Build the game loop
`,
            solution: `import random
secret = 42
guesses = [20, 55, 38, 45, 42]
index = 0
attempts = 0

print(f"🎯 Guess the number! (1-100)")

while index < len(guesses):
    guess = guesses[index]
    attempts += 1
    index += 1
    
    if guess < secret:
        print(f"  Guess \${guess}: 📉 Too low!")
    elif guess > secret:
        print(f"  Guess \${guess}: 📈 Too high!")
    else:
        print(f"  Guess \${guess}: 🎉 Correct in \${attempts} attempts!")
        break
else:
    print(f"  Out of guesses! The number was \${secret}")`,
            explanation: "Classic guessing game! while + break for correct guess, else for running out of guesses."
        },
        {
            id: "wex11", difficulty: "Medium",
            title: "Exercise 11: Reverse a Number",
            description: "Reverse the digits of a number",
            starterCode: `# Reverse 12345 → 54321 using while loop
number = 12345

# Your code here
`,
            solution: `number = 12345
original = number
reversed_num = 0

while number > 0:
    digit = number % 10
    reversed_num = reversed_num * 10 + digit
    number //= 10

print(f"Original: \${original}")
print(f"Reversed: \${reversed_num}")`,
            explanation: "Extract last digit with % 10, build reversed number by multiplying by 10 and adding. Mathematical elegance!"
        },
        {
            id: "wex12", difficulty: "Medium",
            title: "Exercise 12: while...else Search",
            description: "Search for an item using while...else",
            starterCode: `# Search for "diamond" in inventory using while...else
inventory = ["sword", "shield", "potion", "map", "diamond", "scroll"]
target = "diamond"
index = 0

# Use while...else
`,
            solution: `inventory = ["sword", "shield", "potion", "map", "diamond", "scroll"]
target = "diamond"
index = 0

print(f"Searching for '{target}'...")

while index < len(inventory):
    item = inventory[index]
    print(f"  Checking slot \${index}: {item}")
    if item == target:
        print(f"  🎉 Found '{target}' at slot \${index}!")
        break
    index += 1
else:
    print(f"  ❌ '{target}' not found in inventory!")

print(f"Searched \${index + 1} slots")`,
            explanation: "while...else is perfect for search! else runs only if break was NOT used (item not found)."
        },
        {
            id: "wex13", difficulty: "Medium",
            title: "Exercise 13: Nested While – Pattern",
            description: "Print a triangle pattern using nested while",
            starterCode: `# Print:
# *
# **
# ***
# ****
# *****

row = 1

# Use nested while
`,
            solution: `row = 1

while row <= 5:
    col = 0
    line = ""
    while col < row:
        line += "⭐"
        col += 1
    print(f"  Row \${row}: {line}")
    row += 1

print()
print("Inverted triangle:")
row = 5
while row >= 1:
    col = 0
    line = ""
    while col < row:
        line += "🔷"
        col += 1
    print(f"  Row \${row}: {line}")
    row -= 1`,
            explanation: "Nested while for patterns! Outer controls rows, inner controls columns per row. Don't forget to reset col!"
        },
        {
            id: "wex14", difficulty: "Hard",
            title: "Exercise 14: Binary Search",
            description: "Implement binary search with while loop",
            starterCode: `# Binary search for target in sorted list
sorted_list = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
target = 23

# Implement binary search
`,
            solution: `sorted_list = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
target = 23

low = 0
high = len(sorted_list) - 1
steps = 0

print(f"Searching for \${target} in {sorted_list}")
print()

while low <= high:
    steps += 1
    mid = (low + high) // 2
    mid_val = sorted_list[mid]
    
    print(f"  Step \${steps}: low=\${low}, high=\${high}, mid=\${mid}, value=\${mid_val}")
    
    if mid_val == target:
        print(f"  🎉 Found \${target} at index \${mid} in \${steps} steps!")
        break
    elif mid_val < target:
        print(f"    \${mid_val} < \${target}, search RIGHT half")
        low = mid + 1
    else:
        print(f"    \${mid_val} > \${target}, search LEFT half")
        high = mid - 1
else:
    print(f"  ❌ \${target} not found after \${steps} steps")`,
            explanation: "Binary search halves the search space each iteration! O(log n) efficiency. Classic while loop algorithm."
        },
        {
            id: "wex15", difficulty: "Hard",
            title: "Exercise 15: Collatz Conjecture",
            description: "Implement the Collatz sequence and track stats",
            starterCode: `# Collatz: if even → n/2, if odd → 3n+1
# Keep going until n = 1
n = 27

# Track steps, max value, and full sequence
`,
            solution: `n = 27
original = n
steps = 0
max_value = n
sequence = [n]

print(f"Collatz sequence starting from \${n}:")

while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    
    steps += 1
    sequence.append(n)
    if n > max_value:
        max_value = n

print(f"  Steps to reach 1: \${steps}")
print(f"  Maximum value reached: \${max_value}")
print(f"  First 10 values: \${sequence[:10]}")
print(f"  Last 5 values: \${sequence[-5:]}")
print(f"  Full length: \${len(sequence)}")`,
            explanation: "Collatz is a famous unsolved math problem! Great example of a while loop where we don't know how many iterations."
        },
        {
            id: "wex16", difficulty: "Hard",
            title: "Exercise 16: Stack Simulation",
            description: "Implement a stack (LIFO) using while loop",
            starterCode: `# Simulate a stack: push and pop operations
stack = []
operations = [
    ("push", 10), ("push", 20), ("push", 30),
    ("pop", None), ("push", 40), ("pop", None), ("pop", None)
]

# Process all operations using while
`,
            solution: `stack = []
operations = [
    ("push", 10), ("push", 20), ("push", 30),
    ("pop", None), ("push", 40), ("pop", None), ("pop", None)
]

index = 0
print("STACK SIMULATION:")

while index < len(operations):
    op, value = operations[index]
    
    if op == "push":
        stack.append(value)
        print(f"  PUSH \${value} → Stack: \${stack}")
    elif op == "pop":
        if stack:
            removed = stack.pop()
            print(f"  POP → Got \${removed}, Stack: \${stack}")
        else:
            print("  POP → ❌ Stack is empty!")
    
    index += 1

print(f"  Final stack: \${stack}")`,
            explanation: "Stack uses LIFO (Last In, First Out). While loop processes operations sequentially!"
        },
        {
            id: "wex17", difficulty: "Hard",
            title: "Exercise 17: Prime Number Checker",
            description: "Check if numbers are prime using while loop",
            starterCode: `# Check if a number is prime using while
def is_prime(n):
    # Your code here
    pass

# Test with several numbers
numbers = [2, 7, 10, 13, 25, 29, 97]
`,
            solution: `def is_prime(n):
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    
    divisor = 3
    while divisor * divisor <= n:
        if n % divisor == 0:
            return False
        divisor += 2
    return True

numbers = [2, 7, 10, 13, 25, 29, 97, 100]

print("PRIME NUMBER CHECKER:")
for num in numbers:
    result = "✅ Prime" if is_prime(num) else "❌ Not prime"
    print(f"  \${num}: {result}")

# Find all primes up to 50
print()
print("Primes up to 50:")
n = 2
primes = []
while n <= 50:
    if is_prime(n):
        primes.append(n)
    n += 1
print(f"  {primes}")`,
            explanation: "Only check divisors up to √n (while divisor*divisor <= n). Skip even numbers for efficiency!"
        },
        {
            id: "wex18", difficulty: "Hard",
            title: "Exercise 18: Text Adventure Game Loop",
            description: "Build a mini text adventure with while game loop",
            starterCode: `# Mini text adventure with game loop
player = {"health": 100, "gold": 0, "room": "entrance"}

# Build the game loop
`,
            solution: `player = {"health": 100, "gold": 0, "room": "entrance"}

# Simulated actions
actions = ["explore", "explore", "fight", "heal", "explore", "quit"]
action_index = 0

print("🏰 DUNGEON ADVENTURE")
print("=" * 40)

while player["health"] > 0 and action_index < len(actions):
    action = actions[action_index]
    action_index += 1
    
    print(f"  HP: \${player['health']} | Gold: \${player['gold']}")
    
    if action == "quit":
        print("  🚪 You leave the dungeon!")
        break
    
    elif action == "explore":
        player["gold"] += 10
        print(f"  🔍 Explored! Found 10 gold!")
    
    elif action == "fight":
        player["health"] -= 25
        player["gold"] += 30
        print(f"  ⚔️ Fought monster! -25 HP, +30 gold")
        if player["health"] <= 0:
            print("  💀 You died!")
    
    elif action == "heal":
        heal = min(30, 100 - player["health"])
        player["health"] += heal
        print(f"  💚 Healed +\${heal} HP!")
    
    print()

print(f"  FINAL: HP=\${player['health']}, Gold=\${player['gold']}")`,
            explanation: "Game loops combine while + multiple conditions + break. Check health AND player action each turn!"
        },
        {
            id: "wex19", difficulty: "Hard",
            title: "Exercise 19: Decimal to Binary Converter",
            description: "Convert decimal to binary using while loop",
            starterCode: `# Convert decimal number to binary string
def to_binary(n):
    # Your code here using while
    pass

# Test with several numbers
`,
            solution: `def to_binary(n):
    if n == 0:
        return "0"
    
    binary = ""
    original = n
    
    while n > 0:
        remainder = n % 2
        binary = str(remainder) + binary
        n //= 2
    
    return binary

numbers = [0, 1, 5, 10, 42, 255]
print("DECIMAL TO BINARY:")
for num in numbers:
    result = to_binary(num)
    print(f"  \${num:>4} → \${result:>12} (verify: \${bin(num)})")

# Bonus: Binary to decimal
def to_decimal(binary_str):
    decimal = 0
    index = 0
    while index < len(binary_str):
        bit = int(binary_str[index])
        power = len(binary_str) - 1 - index
        decimal += bit * (2 ** power)
        index += 1
    return decimal

print()
print("BINARY TO DECIMAL:")
for num in numbers:
    binary = to_binary(num)
    back = to_decimal(binary)
    print(f"  \${binary} → \${back}")`,
            explanation: "Divide by 2 repeatedly, prepend the remainder. Same pattern as digit extraction but base 2!"
        },
        {
            id: "wex20", difficulty: "Hard",
            title: "Exercise 20: Robot Factory Simulation",
            description: "Simulate Leo's complete robot factory with while loops",
            starterCode: `# Complete robot factory simulation
# Build robots, check quality, manage inventory
import random

factory = {
    "robots_built": 0,
    "target": 10,
    "parts_available": 25,
    "parts_per_robot": 3,
    "quality_threshold": 70
}

# Build the factory simulation with while
`,
            solution: `import random

factory = {
    "robots_built": 0,
    "target": 10,
    "parts_available": 25,
    "parts_per_robot": 3,
    "quality_threshold": 70
}

passed = 0
failed = 0
parts_used = 0

print("🏭 LEO'S ROBOT FACTORY SIMULATION")
print("=" * 50)

while factory["robots_built"] < factory["target"]:
    # Check parts
    if factory["parts_available"] < factory["parts_per_robot"]:
        print("  ⚠️ Not enough parts! Ordering more...")
        factory["parts_available"] += 10
        continue
    
    # Build robot
    factory["robots_built"] += 1
    factory["parts_available"] -= factory["parts_per_robot"]
    parts_used += factory["parts_per_robot"]
    
    # Quality check (simulated)
    quality = random.randint(40, 100)
    robot_id = f"R-{factory['robots_built']:03d}"
    
    if quality >= factory["quality_threshold"]:
        passed += 1
        status = "✅ PASS"
    else:
        failed += 1
        status = "❌ FAIL"
    
    print(f"  {robot_id}: Quality \${quality}% {status}")

print()
print("=" * 50)
print("📊 FACTORY REPORT:")
print(f"  Robots built: \${factory['robots_built']}")
print(f"  Passed QC: \${passed}")
print(f"  Failed QC: \${failed}")
print(f"  Pass rate: \${passed / factory['robots_built'] * 100:.1f}%")
print(f"  Parts used: \${parts_used}")
print(f"  Parts remaining: \${factory['parts_available']}")`,
            explanation: "Complete simulation combining counter loop, continue for restocking, quality checks, and statistics. This is how real factory software works!"
        }
    ],

    summary: `
        <h3>🎉 Congratulations! You've Mastered Python While Loops!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4>What You've Learned</h4>
                <p style="font-size:15px;line-height:1.8;">
                    <strong>1. While Loop Basics:</strong> Syntax, condition checking, iteration cycle<br>
                    <strong>2. All Patterns:</strong> Counter, sentinel, flag, while True, while...else, nested<br>
                    <strong>3. Loop Control:</strong> break (exit), continue (skip), pass (placeholder)<br>
                    <strong>4. Real-World Uses:</strong> Input validation, games, data processing, math algorithms<br>
                    <strong>5. Advanced Patterns:</strong> Two-pointer, convergence, state machines, nested loops<br>
                    <strong>6. Best Practices:</strong> Safety counters, debugging, memory efficiency, clean code<br>
                    <strong>7. Memory Management:</strong> How variables live in memory during loop execution
                </p>
            </div>
        </div>

        <div class="tip-box">
            <div class="box-icon">🏭</div>
            <div class="box-content">
                <h4>Leo's Final Wisdom</h4>
                <p style="font-size:16px;line-height:1.9;">
                    "While loops are the heartbeat of my robot factory! Every time we need to
                    repeat something until a condition changes — checking quality, building
                    until quota is met, retrying connections — that's a while loop.
                    Master them, and you control the rhythm of your programs!"
                </p>
                <p style="font-size:15px;margin-top:15px;">
                    <strong>Remember:</strong><br>
                    • Initialize before, update inside, exit guaranteed<br>
                    • Use <code>for</code> when you know the count, <code>while</code> when you don't<br>
                    • Always add safety limits to <code>while True</code><br>
                    • Update counter BEFORE <code>continue</code><br>
                    • <code>break</code> only exits ONE loop level<br>
                    • Keep loop bodies short and extract functions<br>
                    • Debug by printing the loop variable each iteration!
                </p>
            </div>
        </div>

        <div class="visual-container">
            <h4>🚀 Next Steps</h4>
            <p style="font-size:16px;line-height:1.9;">
                Now that you've mastered while loops, you're ready for:<br><br>
                <strong>• For Loops</strong> — Iterate over sequences efficiently<br>
                <strong>• List Comprehensions</strong> — One-line loops for lists<br>
                <strong>• Functions</strong> — Reusable code blocks<br>
                <strong>• Error Handling</strong> — try/except for robust programs
            </p>
        </div>
    `
};