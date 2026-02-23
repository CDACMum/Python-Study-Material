// 🎯🎯🎯 PYTHON MATCH STATEMENT – ULTIMATE COMPREHENSIVE GUIDE 🎯🎯🎯
// The most detailed, beginner-friendly guide to Python Match (Switch/Case)!
// Featuring: Alex's Menu System, 6 Sections, Pattern Matching, 20 Exercises!

var match = {
    title: "Python Match Statement – Complete Mastery",
    description: "Master Python Match with Alex's Menu System!",
    breadcrumb: ["Control Flow", "Match Statement"],

    sections: [

        // ─── SECTION 1: INTRO ─────────────────────────────────────
        {
            id: "match-story-intro",
            title: "🍕 Alex's Menu System – Introduction to Match",
            content: `
                <h3>🍕 Alex's Menu System – Why We Need Match Statements!</h3>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🍕</div>
                        <h4 class="beginner-tip-title">Meet Alex – Building a Restaurant Ordering System!</h4>
                    </div>
                    <p style="font-size:18px;line-height:1.9;color:var(--text-primary);">
                        Alex is a 21-year-old developer building an online food ordering system in Python.
                        She quickly realized: handling multiple menu choices with if...elif is MESSY!
                    </p>
                    <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;margin-top:10px;font-size:14px;">
# ❌ Alex's first (terrible) attempt:
menu_choice = "pizza"

if menu_choice == "pizza":
    print("Pizza selected")
elif menu_choice == "burger":
    print("Burger selected")
elif menu_choice == "pasta":
    print("Pasta selected")
elif menu_choice == "salad":
    print("Salad selected")
# Imagine 50 menu items! 😱</pre>
                    <p style="font-size:17px;line-height:1.9;color:var(--text-primary);margin-top:10px;">
                        <strong>The solution: Python 3.10+ Match Statement!</strong> It's like a smart
                        switch/case with superpowers — pattern matching, guards, and more!
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🎯 What Is a Match Statement? — Visual Comparison</h4>
                    <svg viewBox="0 0 900 520" style="max-width:100%;height:auto;">
                        <rect width="900" height="520" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">Match vs if...elif — Side by Side</text>
                        
                        <!-- Left: if...elif -->
                        <rect x="50" y="60" width="380" height="240" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="240" y="88" text-anchor="middle" fill="#ef4444" font-size="16" font-weight="bold">❌ OLD WAY: if...elif (Verbose!)</text>
                        
                        <text x="70" y="115" fill="#e2e8f0" font-size="12" font-family="monospace">choice = "pizza"</text>
                        <text x="70" y="133" fill="#e2e8f0" font-size="12" font-family="monospace"></text>
                        <text x="70" y="151" fill="#e2e8f0" font-size="12" font-family="monospace">if choice == "pizza":</text>
                        <text x="70" y="169" fill="#e2e8f0" font-size="12" font-family="monospace">    price = 12.99</text>
                        <text x="70" y="187" fill="#e2e8f0" font-size="12" font-family="monospace">elif choice == "burger":</text>
                        <text x="70" y="205" fill="#e2e8f0" font-size="12" font-family="monospace">    price = 9.99</text>
                        <text x="70" y="223" fill="#e2e8f0" font-size="12" font-family="monospace">elif choice == "pasta":</text>
                        <text x="70" y="241" fill="#e2e8f0" font-size="12" font-family="monospace">    price = 10.99</text>
                        <text x="70" y="259" fill="#e2e8f0" font-size="12" font-family="monospace">else:</text>
                        <text x="70" y="277" fill="#e2e8f0" font-size="12" font-family="monospace">    price = 0</text>
                        
                        <!-- Right: match -->
                        <rect x="470" y="60" width="380" height="240" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="660" y="88" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">✅ NEW WAY: match (Clean!)</text>
                        
                        <text x="490" y="115" fill="#e2e8f0" font-size="12" font-family="monospace">choice = "pizza"</text>
                        <text x="490" y="133" fill="#e2e8f0" font-size="12" font-family="monospace"></text>
                        <text x="490" y="151" fill="#10b981" font-size="12" font-family="monospace">match choice:</text>
                        <text x="490" y="169" fill="#e2e8f0" font-size="12" font-family="monospace">    case "pizza":</text>
                        <text x="490" y="187" fill="#e2e8f0" font-size="12" font-family="monospace">        price = 12.99</text>
                        <text x="490" y="205" fill="#e2e8f0" font-size="12" font-family="monospace">    case "burger":</text>
                        <text x="490" y="223" fill="#e2e8f0" font-size="12" font-family="monospace">        price = 9.99</text>
                        <text x="490" y="241" fill="#e2e8f0" font-size="12" font-family="monospace">    case "pasta":</text>
                        <text x="490" y="259" fill="#e2e8f0" font-size="12" font-family="monospace">        price = 10.99</text>
                        <text x="490" y="277" fill="#e2e8f0" font-size="12" font-family="monospace">    case _:</text>
                        <text x="490" y="295" fill="#e2e8f0" font-size="12" font-family="monospace">        price = 0</text>
                        
                        <!-- Benefits -->
                        <rect x="50" y="320" width="800" height="180" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="10"/>
                        <text x="450" y="348" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="bold">Why Match is Better (Python 3.10+)</text>
                        
                        <text x="80" y="375" fill="#10b981" font-size="13" font-weight="bold">✅ Cleaner Syntax:</text>
                        <text x="80" y="393" fill="#e2e8f0" font-size="12">No repetitive "choice ==" on every line</text>
                        
                        <text x="80" y="418" fill="#3b82f6" font-size="13" font-weight="bold">✅ Pattern Matching:</text>
                        <text x="80" y="436" fill="#e2e8f0" font-size="12">Match complex patterns (tuples, lists, objects)</text>
                        
                        <text x="450" y="375" fill="#f59e0b" font-size="13" font-weight="bold">✅ Structural Matching:</text>
                        <text x="450" y="393" fill="#e2e8f0" font-size="12">Destructure data in the case statement</text>
                        
                        <text x="450" y="418" fill="#ec4899" font-size="13" font-weight="bold">✅ Guard Clauses:</text>
                        <text x="450" y="436" fill="#e2e8f0" font-size="12">Add conditions with "if" in case</text>
                        
                        <text x="80" y="463" fill="#8b5cf6" font-size="13" font-weight="bold">✅ Wildcard (_):</text>
                        <text x="80" y="481" fill="#e2e8f0" font-size="12">Default case catches everything</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>IMPORTANT: Match Requires Python 3.10+</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# Check your Python version:
python --version  # Must be 3.10 or higher!

# If you have Python 3.9 or lower, match won't work!
# You'll get: SyntaxError: invalid syntax

# To use match, you need:
# Python 3.10+ (released October 2021)

# For older versions, stick with if...elif...else</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# ALEX'S MENU SYSTEM – MATCH INTRODUCTION

print("=" * 65)
print("🍕 ALEX'S RESTAURANT ORDERING SYSTEM")
print("=" * 65)
print()

# Basic match statement
menu_choice = "pizza"

print(f"Customer ordered: \${menu_choice}")
print()

match menu_choice:
    case "pizza":
        price = 12.99
        prep_time = 15
        print(f"  🍕 Pizza: $\${price}, \${prep_time} min")
    
    case "burger":
        price = 9.99
        prep_time = 10
        print(f"  🍔 Burger: $\${price}, \${prep_time} min")
    
    case "pasta":
        price = 10.99
        prep_time = 12
        print(f"  🍝 Pasta: $\${price}, \${prep_time} min")
    
    case "salad":
        price = 7.99
        prep_time = 5
        print(f"  🥗 Salad: $\${price}, \${prep_time} min")
    
    case _:  # Wildcard - matches anything!
        print(f"  ❌ '{menu_choice}' not on menu")
        price = 0
        prep_time = 0

print()
print(f"Total: $\${price}")
if prep_time > 0:
    print(f"Estimated time: \${prep_time} minutes")

# Key insight
print()
print("KEY INSIGHT:")
print("  match checks the value ONCE")
print("  Each 'case' is like an elif")
print("  'case _:' is like else (catches everything)")`,
                explanation: `🍕 <strong>Match Introduction Complete!</strong><br><br>

<strong>What Is Match?</strong><br>
• Python's version of switch/case<br>
• Requires Python 3.10+<br>
• Cleaner than if...elif for multiple values<br>
• Supports pattern matching (powerful!)<br><br>

<strong>Basic Syntax:</strong><br>
• <code>match value:</code><br>
• <code>case pattern:</code> for each option<br>
• <code>case _:</code> for default (like else)<br><br>

<strong>Alex's Insight:</strong><br>
"Match makes menu handling SO much cleaner!" 🍕`
            }
        },

        // ─── SECTION 2: BASIC MATCH PATTERNS ─────────────────────
        {
            id: "basic-patterns",
            title: "📋 Basic Match Patterns",
            content: `
                <h3>📋 Basic Match Patterns – All the Ways to Match</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Match statements can match literals, variables, wildcards, and more!
                    Let's explore all the basic patterns.
                </p>

                <div class="visual-container">
                    <h4>📋 All Basic Match Patterns</h4>
                    <svg viewBox="0 0 900 680" style="max-width:100%;height:auto;">
                        <rect width="900" height="680" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">6 Basic Match Patterns</text>

                        <!-- Pattern 1: Literal -->
                        <rect x="50" y="55" width="380" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="240" y="83" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">1. Literal Match</text>
                        <text x="70" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">case "pizza":    # Exact string</text>
                        <text x="70" y="128" fill="#e2e8f0" font-size="13" font-family="monospace">case 42:         # Exact number</text>
                        <text x="70" y="146" fill="#94a3b8" font-size="12">Matches exact values only</text>

                        <!-- Pattern 2: Wildcard -->
                        <rect x="470" y="55" width="380" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="660" y="83" text-anchor="middle" fill="#3b82f6" font-size="15" font-weight="bold">2. Wildcard (_)</text>
                        <text x="490" y="110" fill="#e2e8f0" font-size="13" font-family="monospace">case _:          # Matches anything</text>
                        <text x="490" y="128" fill="#94a3b8" font-size="12">Default case (like else)</text>
                        <text x="490" y="146" fill="#94a3b8" font-size="12">Always put this LAST!</text>

                        <!-- Pattern 3: OR patterns -->
                        <rect x="50" y="170" width="380" height="100" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="240" y="198" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="bold">3. OR Pattern (|)</text>
                        <text x="70" y="225" fill="#e2e8f0" font-size="13" font-family="monospace">case "pizza" | "pasta":</text>
                        <text x="70" y="243" fill="#e2e8f0" font-size="13" font-family="monospace">    # Matches either!</text>
                        <text x="70" y="261" fill="#94a3b8" font-size="12">Multiple values in one case</text>

                        <!-- Pattern 4: Capture -->
                        <rect x="470" y="170" width="380" height="100" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="660" y="198" text-anchor="middle" fill="#ec4899" font-size="15" font-weight="bold">4. Capture Variable</text>
                        <text x="490" y="225" fill="#e2e8f0" font-size="13" font-family="monospace">case x:          # Captures value</text>
                        <text x="490" y="243" fill="#e2e8f0" font-size="13" font-family="monospace">    print(x)     # Use captured value</text>
                        <text x="490" y="261" fill="#94a3b8" font-size="12">Binds to variable name</text>

                        <!-- Pattern 5: Guard clause -->
                        <rect x="50" y="285" width="800" height="100" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="450" y="313" text-anchor="middle" fill="#8b5cf6" font-size="15" font-weight="bold">5. Guard Clause (if)</text>
                        <text x="70" y="340" fill="#e2e8f0" font-size="13" font-family="monospace">case x if x &gt; 100:     # Match AND check condition</text>
                        <text x="70" y="358" fill="#e2e8f0" font-size="13" font-family="monospace">    print("Large order!")</text>
                        <text x="70" y="376" fill="#94a3b8" font-size="12">Adds extra condition to the pattern</text>

                        <!-- Pattern 6: Type patterns -->
                        <rect x="50" y="400" width="800" height="100" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="450" y="428" text-anchor="middle" fill="#06b6d4" font-size="15" font-weight="bold">6. Type Pattern</text>
                        <text x="70" y="455" fill="#e2e8f0" font-size="13" font-family="monospace">case int(x):        # Match int and capture</text>
                        <text x="70" y="473" fill="#e2e8f0" font-size="13" font-family="monospace">case str(s):        # Match str and capture</text>
                        <text x="70" y="491" fill="#94a3b8" font-size="12">Checks type AND binds variable</text>

                        <!-- Order matters -->
                        <rect x="50" y="515" width="800" height="70" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="450" y="543" text-anchor="middle" fill="#ef4444" font-size="15" font-weight="bold">⚠️ CRITICAL: Order Matters!</text>
                        <text x="70" y="563" fill="#e2e8f0" font-size="12">Match stops at FIRST match • Put specific cases BEFORE general ones</text>
                        <text x="70" y="578" fill="#e2e8f0" font-size="12">Put wildcard (_) LAST or it catches everything!</text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        🎯 Pattern Matching Examples
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">OR Pattern — Multiple Values</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Group similar items
size = "medium"

match size:
    case "small" | "s" | "S":
        oz = 12
    case "medium" | "m" | "M":
        oz = 16
    case "large" | "l" | "L":
        oz = 20
    case _:
        oz = 16  # Default to medium

print(f"Size: \${size}, Ounces: \${oz}")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Guard Clause — Conditional Matching</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Match with conditions
quantity = 150

match quantity:
    case q if q <= 0:
        print("Invalid quantity")
    case q if q < 10:
        print(f"Small order: \${q} items")
    case q if q < 100:
        print(f"Medium order: \${q} items")
    case q if q >= 100:
        print(f"Bulk order: \${q} items, 10% discount!")
    case _:
        print("Unknown")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Type Pattern — Match by Type</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# Different handling for different types
value = 42

match value:
    case int(n):
        print(f"Integer: \${n}, doubled = \${n * 2}")
    case str(s):
        print(f"String: '{s}', uppercase = {s.upper()}")
    case float(f):
        print(f"Float: \${f:.2f}")
    case _:
        print(f"Unknown type: \${type(value)}")</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common Mistake: Order of Cases</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# ❌ WRONG - wildcard first catches everything!
match value:
    case _:
        print("Default")    # This ALWAYS runs!
    case "pizza":
        print("Pizza")      # NEVER reached!

# ✅ CORRECT - wildcard last
match value:
    case "pizza":
        print("Pizza")
    case "burger":
        print("Burger")
    case _:                # Now catches leftovers
        print("Default")

# ❌ WRONG - general before specific
match age:
    case x if x > 0:
        print("Positive")   # Catches 5!
    case x if x > 18:
        print("Adult")      # NEVER reached!

# ✅ CORRECT - specific before general
match age:
    case x if x > 18:
        print("Adult")
    case x if x > 0:
        print("Positive")</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# BASIC MATCH PATTERNS – ALL VARIATIONS

print("=" * 65)
print("📋 BASIC MATCH PATTERNS")
print("=" * 65)
print()

# Pattern 1: Literal match
print("1. LITERAL MATCH:")
payment = "credit"
match payment:
    case "cash":
        print("   Cash payment")
    case "credit":
        print("   Credit card payment")
    case "debit":
        print("   Debit card payment")
    case _:
        print("   Unknown payment method")
print()

# Pattern 2: OR pattern
print("2. OR PATTERN:")
size = "M"
match size:
    case "small" | "s" | "S":
        oz = 12
        print(f"   Small (\${oz} oz)")
    case "medium" | "m" | "M":
        oz = 16
        print(f"   Medium (\${oz} oz)")
    case "large" | "l" | "L":
        oz = 20
        print(f"   Large (\${oz} oz)")
    case _:
        print("   Invalid size")
print()

# Pattern 3: Guard clause
print("3. GUARD CLAUSE:")
total = 150
match total:
    case x if x <= 0:
        print(f"   Invalid: $\${x}")
    case x if x < 50:
        print(f"   Small order: $\${x}")
    case x if x < 100:
        print(f"   Medium order: $\${x}")
    case x if x >= 100:
        print(f"   Bulk order: $\${x}, 10% off!")
print()

# Pattern 4: Type pattern
print("4. TYPE PATTERN:")
value = 42
match value:
    case int(n):
        print(f"   Integer: \${n} * 2 = \${n * 2}")
    case str(s):
        print(f"   String: '{s}' has {len(s)} chars")
    case float(f):
        print(f"   Float: \${f:.2f}")

# Pattern 5: Capture variable
value2 = "pizza"
match value2:
    case item:  # Captures ANY value
        print(f"   Captured: '{item}'")`,
                explanation: `📋 <strong>Basic Patterns Mastered!</strong><br><br>

<strong>5 Key Patterns:</strong><br>
• Literal: <code>case "value":</code><br>
• OR: <code>case "a" | "b":</code><br>
• Wildcard: <code>case _:</code><br>
• Guard: <code>case x if x > 10:</code><br>
• Type: <code>case int(n):</code><br><br>

<strong>Critical Rule:</strong><br>
Put specific cases BEFORE general ones!<br>
Wildcard (_) always goes LAST!<br><br>

<strong>Alex's Tip:</strong><br>
"Use OR patterns for similar items!" 🍕`
            }
        },

        // ─── SECTION 3: STRUCTURAL PATTERNS ──────────────────────
        {
            id: "structural-patterns",
            title: "🔬 Structural Pattern Matching",
            content: `
                <h3>🔬 Structural Pattern Matching – The Real Power!</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    This is where match truly shines! You can match and destructure complex
                    data structures like tuples, lists, and dictionaries in one elegant pattern.
                </p>

                <div class="visual-container">
                    <h4>🔬 Structural Patterns</h4>
                    <svg viewBox="0 0 900 720" style="max-width:100%;height:auto;">
                        <rect width="900" height="720" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Structural Pattern Matching</text>

                        <!-- Tuple patterns -->
                        <rect x="50" y="60" width="800" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="450" y="88" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">1. Tuple Patterns</text>
                        <text x="80" y="115" fill="#e2e8f0" font-size="13" font-family="monospace">case (x, y):            # Match 2-tuple, capture values</text>
                        <text x="80" y="133" fill="#e2e8f0" font-size="13" font-family="monospace">case (x, y, z):         # Match 3-tuple</text>
                        <text x="80" y="151" fill="#e2e8f0" font-size="13" font-family="monospace">case (0, y):            # Match (0, anything)</text>
                        <text x="80" y="169" fill="#e2e8f0" font-size="13" font-family="monospace">case (x, 0) | (0, x):   # Match either (x,0) or (0,x)</text>

                        <!-- List patterns -->
                        <rect x="50" y="205" width="800" height="148" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="450" y="233" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">2. List Patterns</text>
                        <text x="80" y="260" fill="#e2e8f0" font-size="13" font-family="monospace">case []:                # Empty list</text>
                        <text x="80" y="278" fill="#e2e8f0" font-size="13" font-family="monospace">case [x]:               # Single item</text>
                        <text x="80" y="296" fill="#e2e8f0" font-size="13" font-family="monospace">case [first, *rest]:    # Head + tail</text>
                        <text x="80" y="314" fill="#e2e8f0" font-size="13" font-family="monospace">case [a, b, c]:         # Exactly 3 items</text>
                        <text x="80" y="332" fill="#e2e8f0" font-size="13" font-family="monospace">case [x, _, z]:         # Match 1st, 3rd (ignore 2nd)</text>

                        <!-- Dict patterns -->
                        <rect x="50" y="368" width="800" height="148" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="450" y="396" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">3. Dict Patterns (Mapping)</text>
                        <text x="80" y="423" fill="#e2e8f0" font-size="13" font-family="monospace">case {{"type": "pizza"}}:         # Must have "type" key</text>
                        <text x="80" y="441" fill="#e2e8f0" font-size="13" font-family="monospace">case {{"x": a, "y": b}}:          # Extract x and y values</text>
                        <text x="80" y="459" fill="#e2e8f0" font-size="13" font-family="monospace">case {{"name": n, **rest}}:      # Extract name, rest in dict</text>
                        <text x="80" y="477" fill="#e2e8f0" font-size="13" font-family="monospace">case {{"type": "user", "id": i}}: # Multiple keys</text>
                        <text x="80" y="495" fill="#94a3b8" font-size="12">Note: Extra keys are ignored! Only checks specified keys.</text>

                        <!-- Nested patterns -->
                        <rect x="50" y="531" width="800" height="94" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="450" y="559" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">4. Nested Patterns</text>
                        <text x="80" y="586" fill="#e2e8f0" font-size="13" font-family="monospace">case [[a, b], [c, d]]:       # Nested lists</text>
                        <text x="80" y="604" fill="#e2e8f0" font-size="13" font-family="monospace">case {{"user": {{"name": n}}}}: # Nested dicts</text>

                        <!-- Star pattern -->
                        <rect x="50" y="640" width="800" height="65" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="450" y="668" text-anchor="middle" fill="#8b5cf6" font-size="16" font-weight="bold">5. Star Pattern (*rest)</text>
                        <text x="80" y="695" fill="#e2e8f0" font-size="13" font-family="monospace">case [first, *middle, last]:  # Capture first, last, and middle</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Destructuring — Unpack Data in One Line!</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
# Tuple destructuring
point = (10, 20)

match point:
    case (0, 0):
        print("Origin")
    case (0, y):
        print(f"On Y-axis at \${y}")
    case (x, 0):
        print(f"On X-axis at \${x}")
    case (x, y):
        print(f"Point at (\${x}, \${y})")

# List destructuring with *rest
items = ["pizza", "burger", "pasta", "salad"]

match items:
    case []:
        print("Empty cart")
    case [single]:
        print(f"One item: \${single}")
    case [first, *rest]:
        print(f"First: \${first}, Rest: \${rest}")

# Dict destructuring
order = {"item": "pizza", "size": "large", "qty": 2}

match order:
    case {"item": item, "qty": qty}:
        print(f"\${qty}x \${item}")
        # "size" is ignored — dict patterns match partial!</pre>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        🎯 Real-World Structural Patterns
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Command Processing (Lists)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
command = ["move", "player", 10, 20]

match command:
    case ["quit"]:
        print("Quitting game")
    case ["move", entity, x, y]:
        print(f"Moving \${entity} to (\${x}, \${y})")
    case ["attack", target]:
        print(f"Attacking \${target}")
    case ["pickup", *items]:
        print(f"Picking up: \${items}")
    case _:
        print("Unknown command")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">API Response Handling (Dicts)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
response = {"status": "success", "data": {"user": "alex", "score": 100}}

match response:
    case {"status": "error", "message": msg}:
        print(f"Error: \${msg}")
    case {"status": "success", "data": data}:
        print(f"Success! Data: \${data}")
    case {"status": "pending"}:
        print("Request pending...")
    case _:
        print("Unknown response format")</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Coordinates (Tuples)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
point = (10, 20, 30)  # 3D point

match point:
    case (0, 0, 0):
        print("Origin")
    case (x, 0, 0):
        print(f"On X-axis: \${x}")
    case (0, y, 0):
        print(f"On Y-axis: \${y}")
    case (0, 0, z):
        print(f"On Z-axis: \${z}")
    case (x, y, z):
        print(f"3D point: (\${x}, \${y}, \${z})")</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Important: Dict Patterns Match Partially!</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
data = {"name": "Alex", "age": 21, "city": "NYC"}

# This MATCHES! (even though "city" isn't in pattern)
match data:
    case {"name": n, "age": a}:
        print(f"\${n}, \${a}")  # Alex, 21
        # "city" key is ignored!

# Dict patterns only check for SPECIFIED keys
# Extra keys don't prevent a match!

# If you want to capture extras:
match data:
    case {"name": n, **rest}:
        print(f"Name: \${n}")
        print(f"Rest: \${rest}")  # {"age": 21, "city": "NYC"}</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# STRUCTURAL PATTERN MATCHING – COMPLEX DATA

print("=" * 65)
print("🔬 STRUCTURAL PATTERN MATCHING")
print("=" * 65)
print()

# 1. Tuple patterns
print("1. TUPLE PATTERNS (Coordinates):")
point = (10, 20)

match point:
    case (0, 0):
        print("   Origin")
    case (0, y):
        print(f"   On Y-axis at \${y}")
    case (x, 0):
        print(f"   On X-axis at \${x}")
    case (x, y):
        print(f"   Point at (\${x}, \${y})")
print()

# 2. List patterns
print("2. LIST PATTERNS (Shopping cart):")
cart = ["pizza", "burger", "pasta"]

match cart:
    case []:
        print("   Empty cart")
    case [single]:
        print(f"   One item: \${single}")
    case [first, second]:
        print(f"   Two items: \${first}, \${second}")
    case [first, *rest]:
        print(f"   First: \${first}")
        print(f"   Rest: \${rest}")
print()

# 3. Dict patterns (Order processing)
print("3. DICT PATTERNS (Order):")
order = {
    "item": "pizza",
    "size": "large",
    "qty": 2,
    "extra_cheese": True
}

match order:
    case {"item": item, "qty": qty}:
        print(f"   Order: \${qty}x \${item}")
        # size and extra_cheese ignored!
print()

# 4. Nested patterns
print("4. NESTED PATTERNS (Game command):")
command = ["move", "player", (10, 20)]

match command:
    case ["move", entity, (x, y)]:
        print(f"   Moving \${entity} to (\${x}, \${y})")
    case ["attack", target, damage]:
        print(f"   Attack \${target} for \${damage} damage")
print()

# 5. API response handling
print("5. API RESPONSE:")
response = {"status": "success", "data": {"score": 100}}

match response:
    case {"status": "error", "message": msg}:
        print(f"   Error: \${msg}")
    case {"status": "success", "data": data}:
        print(f"   Success! Score: \${data.get('score')}")`,
                explanation: `🔬 <strong>Structural Patterns Mastered!</strong><br><br>

<strong>3 Main Structures:</strong><br>
• Tuples: <code>case (x, y):</code><br>
• Lists: <code>case [first, *rest]:</code><br>
• Dicts: <code>case {"key": val}:</code><br><br>

<strong>Key Features:</strong><br>
• Destructure in one line<br>
• <code>*rest</code> captures remaining items<br>
• Dict patterns match partially<br>
• Nest patterns arbitrarily deep<br><br>

<strong>Alex's Power Move:</strong><br>
"Parse complex data in ONE case!" 🍕`
            }
        },

        // Continue with remaining sections...
        // I'll create the remaining 3 sections (Class Patterns, When to Use Match, Best Practices)
        // and all 20 exercises in the next file due to length

        {
            id: "class-patterns",
            title: "🏗️ Class Patterns & Object Matching",
            content: `
                <h3>🏗️ Class Patterns – Matching Objects</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Match can also match class instances and extract their attributes!
                    This is incredibly powerful for object-oriented code.
                </p>

                <div class="visual-container">
                    <h4>🏗️ Class Pattern Syntax</h4>
                    <svg viewBox="0 0 900 420" style="max-width:100%;height:auto;">
                        <rect width="900" height="420" fill="#0f172a"/>
                        <text x="450" y="36" text-anchor="middle" fill="#818cf8" font-size="22" font-weight="bold">Class Pattern Matching</text>
                        
                        <!-- Syntax -->
                        <rect x="50" y="60" width="800" height="140" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="450" y="88" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">Basic Class Pattern Syntax</text>
                        <text x="80" y="115" fill="#e2e8f0" font-size="13" font-family="monospace">case ClassName():              # Match instance of class</text>
                        <text x="80" y="133" fill="#e2e8f0" font-size="13" font-family="monospace">case ClassName(attr=value):    # Match + check attribute</text>
                        <text x="80" y="151" fill="#e2e8f0" font-size="13" font-family="monospace">case ClassName(x=a, y=b):      # Extract multiple attrs</text>
                        <text x="80" y="169" fill="#e2e8f0" font-size="13" font-family="monospace">case ClassName(x=a) if a>10:   # With guard clause</text>
                        
                        <!-- Example -->
                        <rect x="50" y="215" width="800" height="190" fill="#1e293b" stroke="#3b82f6" stroke-width="2" rx="10"/>
                        <text x="450" y="243" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">Example: Order Processing</text>
                        <text x="80" y="270" fill="#10b981" font-size="13" font-family="monospace">class Order:</text>
                        <text x="80" y="288" fill="#10b981" font-size="13" font-family="monospace">    def __init__(self, item, qty, urgent=False):</text>
                        <text x="80" y="306" fill="#10b981" font-size="13" font-family="monospace">        self.item, self.qty, self.urgent = item, qty, urgent</text>
                        <text x="80" y="330" fill="#e2e8f0" font-size="13" font-family="monospace">match order:</text>
                        <text x="80" y="348" fill="#e2e8f0" font-size="13" font-family="monospace">    case Order(urgent=True):</text>
                        <text x="80" y="366" fill="#e2e8f0" font-size="13" font-family="monospace">        process_immediately()</text>
                        <text x="80" y="384" fill="#e2e8f0" font-size="13" font-family="monospace">    case Order(item=i, qty=q) if q &gt; 10:</text>
                        <text x="80" y="402" fill="#e2e8f0" font-size="13" font-family="monospace">        bulk_discount(i, q)</text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Class Patterns with Dataclasses</h4>
                        <pre style="background:#000;color:#0f0;padding:14px;border-radius:8px;font-size:14px;">
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

@dataclass
class Circle:
    center: Point
    radius: int

# Pattern matching works beautifully!
shape = Circle(Point(0, 0), 10)

match shape:
    case Circle(center=Point(0, 0), radius=r):
        print(f"Circle at origin, radius \${r}")
    case Circle(center=Point(x, y), radius=r) if r > 5:
        print(f"Large circle at (\${x}, \${y})")
    case Circle(center=c, radius=r):
        print(f"Circle: \${c}, radius \${r}")</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# CLASS PATTERN MATCHING

print("=" * 65)
print("🏗️ CLASS PATTERN MATCHING")
print("=" * 65)
print()

# Define classes
class Order:
    def __init__(self, item, qty, urgent=False):
        self.item = item
        self.qty = qty
        self.urgent = urgent
    
    def __repr__(self):
        return f"Order(\${self.item}, qty=\${self.qty}, urgent=\${self.urgent})"

class Refund:
    def __init__(self, order_id, amount):
        self.order_id = order_id
        self.amount = amount
    
    def __repr__(self):
        return f"Refund(#\${self.order_id}, $\${self.amount})"

# Test different requests
requests = [
    Order("pizza", 2, urgent=True),
    Order("burger", 15, urgent=False),
    Refund(12345, 25.99)
]

for req in requests:
    print(f"Processing: \${req}")
    
    match req:
        case Order(urgent=True):
            print("  ⚡ URGENT! Processing immediately")
        
        case Order(item=i, qty=q) if q >= 10:
            print(f"  📦 Bulk order: \${q}x \${i}, 10% discount")
        
        case Order(item=i, qty=q):
            print(f"  ✅ Standard order: \${q}x \${i}")
        
        case Refund(order_id=oid, amount=amt):
            print(f"  💰 Refund $\${amt} for order #\${oid}")
        
        case _:
            print("  ❌ Unknown request type")
    
    print()`,
                explanation: `🏗️ <strong>Class Patterns Complete!</strong><br><br>

<strong>Syntax:</strong><br>
<code>case ClassName(attr=value):</code><br><br>

<strong>Features:</strong><br>
• Match by class type<br>
• Extract attributes<br>
• Combine with guards<br>
• Works great with dataclasses<br><br>

<strong>Alex's Use Case:</strong><br>
"Perfect for processing different order types!" 🍕`
            }
        },

        {
            id: "when-to-use",
            title: "🤔 When to Use Match vs if...elif",
            content: `
                <h3>🤔 When to Use Match vs if...elif</h3>
                <p style="font-size:18px;line-height:1.9;font-weight:500;">
                    Both match and if...elif can solve the same problems. When should you use each?
                </p>

                <div class="info-box">
                    <div class="box-icon">✅</div>
                    <div class="box-content">
                        <h4>Use Match When:</h4>
                        <p style="font-size:15px;line-height:1.8;">
                            <strong>1. Dispatching on values</strong> — Checking a variable against multiple fixed values<br>
                            <strong>2. Destructuring data</strong> — Need to extract parts of tuples/lists/dicts<br>
                            <strong>3. Type checking</strong> — Different handling for different types<br>
                            <strong>4. Command parsing</strong> — Processing structured commands<br>
                            <strong>5. State machines</strong> — Handling different states/actions<br>
                            <strong>6. Pattern complexity</strong> — When patterns are more than simple equality
                        </p>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Use if...elif When:</h4>
                        <p style="font-size:15px;line-height:1.8;">
                            <strong>1. Range checks</strong> — if score >= 90, if age > 18<br>
                            <strong>2. Complex conditions</strong> — Combining multiple boolean expressions<br>
                            <strong>3. Python < 3.10</strong> — Match not available<br>
                            <strong>4. Simple comparisons</strong> — Just one or two cases<br>
                            <strong>5. Short-circuit logic</strong> — Need AND/OR evaluation<br>
                            <strong>6. Non-equality checks</strong> — Greater/less than, contains, etc.
                        </p>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color:var(--success);margin-bottom:20px;font-size:20px;">
                        📊 Side-by-Side Comparisons
                    </h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Simple Dispatch (Match Better)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# ❌ if...elif (repetitive)
if action == "save":
    save()
elif action == "load":
    load()
elif action == "quit":
    quit()

# ✅ Match (cleaner!)
match action:
    case "save": save()
    case "load": load()
    case "quit": quit()</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Range Checks (if...elif Better)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# ✅ if...elif (natural for ranges)
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"

# ❌ Match (awkward for ranges)
match score:
    case x if x >= 90: grade = "A"
    case x if x >= 80: grade = "B"
    case x if x >= 70: grade = "C"</pre>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size:18px;">Destructuring (Match MUCH Better)</h5>
                            <pre style="background:#000;color:#0f0;padding:16px;border-radius:8px;font-size:14px;">
# ❌ if...elif (manual unpacking)
if len(point) == 2:
    x, y = point
    if x == 0 and y == 0:
        print("Origin")
    elif x == 0:
        print(f"Y-axis: \${y}")

# ✅ Match (elegant!)
match point:
    case (0, 0): print("Origin")
    case (0, y): print(f"Y-axis: \${y}")
    case (x, 0): print(f"X-axis: \${x}")
    case (x, y): print(f"Point: (\${x}, \${y})")</pre>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# WHEN TO USE MATCH VS IF...ELIF

print("=" * 65)
print("🤔 MATCH VS IF...ELIF COMPARISON")
print("=" * 65)
print()

# Scenario 1: Menu dispatch (Match wins!)
print("SCENARIO 1: Menu Dispatch")
choice = "pizza"

print("  Using match:")
match choice:
    case "pizza": print("    🍕 Pizza: $12.99")
    case "burger": print("    🍔 Burger: $9.99")
    case "pasta": print("    🍝 Pasta: $10.99")
    case _: print("    ❌ Not available")
print()

# Scenario 2: Grade ranges (if...elif wins!)
print("SCENARIO 2: Grade Ranges")
score = 85

print("  Using if...elif:")
if score >= 90:
    print("    Grade: A")
elif score >= 80:
    print("    Grade: B")
elif score >= 70:
    print("    Grade: C")
else:
    print("    Grade: F")
print()

# Scenario 3: Command parsing (Match wins!)
print("SCENARIO 3: Command Parsing")
command = ["move", "player", 10, 20]

print("  Using match:")
match command:
    case ["quit"]:
        print("    Quitting...")
    case ["move", entity, x, y]:
        print(f"    Moving \${entity} to (\${x}, \${y})")
    case ["attack", target]:
        print(f"    Attacking \${target}")
    case _:
        print("    Unknown command")
print()

# Scenario 4: Type handling (Match wins!)
print("SCENARIO 4: Type Handling")
value = 42

print("  Using match:")
match value:
    case int(n):
        print(f"    Integer: \${n * 2}")
    case str(s):
        print(f"    String: \${s.upper()}")
    case float(f):
        print(f"    Float: \${f:.2f}")`,
                explanation: `🤔 <strong>Decision Guide Complete!</strong><br><br>

<strong>Use Match For:</strong><br>
• Value dispatch<br>
• Destructuring<br>
• Type checking<br>
• Command parsing<br><br>

<strong>Use if...elif For:</strong><br>
• Range checks<br>
• Complex boolean logic<br>
• Python < 3.10<br>
• Simple comparisons<br><br>

<strong>Alex's Rule:</strong><br>
"If checking equality on one variable → match!<br>
If checking ranges/booleans → if...elif!" 🍕`
            }
        },

        {
            id: "best-practices",
            title: "🎯 Best Practices & Common Pitfalls",
            content: `
                <h3>🎯 Match Best Practices & Common Pitfalls</h3>
                
                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Top 5 Match Mistakes</h4>
                        <pre style="background:#000;color:#f44;padding:14px;border-radius:8px;font-size:14px;">
# 1. Wildcard not last
match x:
    case _:           # ❌ Catches everything!
        print("Any")
    case 5:           # Never reached
        print("Five")

# 2. Forgetting underscore in dict patterns
match data:
    case {"x": a, "y": b}:    # ✅ Correct
    case {x: a, y: b}:        # ❌ x and y are VARIABLES, not keys!

# 3. Mutable defaults in class patterns
@dataclass
class Item:
    tags: list = []  # ❌ Shared across instances!

# 4. Not using guards for ranges
match age:
    case 18:    # ❌ Only matches exactly 18
    case x if x >= 18:  # ✅ Matches 18 and above

# 5. Comparing constants without quotes
match status:
    case SUCCESS:   # ❌ Variable! Matches anything, binds to SUCCESS
    case "SUCCESS": # ✅ Literal string</pre>
                    </div>
                </div>

                <div class="tip-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Alex's Match Best Practices</h4>
                        <p style="font-size:15px;line-height:1.8;">
                            <strong>1. Order matters</strong> — Put specific patterns before general ones<br>
                            <strong>2. Use guards sparingly</strong> — Too many guards? Use if...elif instead<br>
                            <strong>3. Keep cases simple</strong> — Each case should do one thing<br>
                            <strong>4. Use _ for unused captures</strong> — case [first, _, last]<br>
                            <strong>5. Document complex patterns</strong> — Add comments!<br>
                            <strong>6. Prefer match for dispatch</strong> — Cleaner than long if...elif<br>
                            <strong>7. Use OR patterns</strong> — Combine similar cases<br>
                            <strong>8. Test edge cases</strong> — Empty lists, None, zeros
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# MATCH BEST PRACTICES

print("=" * 65)
print("🎯 MATCH BEST PRACTICES")
print("=" * 65)
print()

# Best Practice 1: Order specific to general
print("1. SPECIFIC BEFORE GENERAL:")
value = 0
match value:
    case 0:
        print("   Zero (specific)")
    case x if x > 0:
        print("   Positive")
    case x:
        print("   Negative")
print()

# Best Practice 2: Use OR for similar cases
print("2. OR PATTERNS FOR GROUPING:")
size = "M"
match size:
    case "XS" | "S":
        oz = 8
        print(f"   Small sizes: \${oz}oz")
    case "M" | "L":
        oz = 16
        print(f"   Medium/Large: \${oz}oz")
    case "XL" | "XXL":
        oz = 24
        print(f"   Extra large: \${oz}oz")
print()

# Best Practice 3: Use _ for unused values
print("3. UNDERSCORE FOR UNUSED:")
data = ("user", 12345, "active", "premium")
match data:
    case (type_, id_, _, tier):  # Ignore status
        print(f"   Type: \${type_}, ID: \${id_}, Tier: \${tier}")
print()

# Best Practice 4: Document complex patterns
print("4. COMMENT COMPLEX PATTERNS:")
order = {"type": "delivery", "items": 3, "total": 45.99}
match order:
    # Match delivery orders with 3+ items and total > 40
    case {"type": "delivery", "items": n, "total": t} if n >= 3 and t > 40:
        print(f"   Free delivery! \${n} items, $\${t}")
    case {"type": "delivery"}:
        print("   Standard delivery")
print()

# Best Practice 5: Handle None explicitly
print("5. HANDLE None EXPLICITLY:")
value = None
match value:
    case None:
        print("   Value is None (handled explicitly)")
    case 0:
        print("   Value is zero")
    case x:
        print(f"   Value is \${x}")`,
                explanation: `🎯 <strong>Best Practices Mastered!</strong><br><br>

<strong>Key Rules:</strong><br>
• Specific before general<br>
• Use OR to group similar cases<br>
• Use _ for unused values<br>
• Document complex patterns<br>
• Handle None explicitly<br>
• Wildcard always last<br><br>

<strong>Alex's Wisdom:</strong><br>
"Match is powerful, but readable code wins!" 🍕`
            }
        }

    ], // end sections

    // All 20 exercises will be added in the next response due to length...
    practiceExercises: [
        {
            id: "ex1", difficulty: "Easy",
            title: "Exercise 1: Basic Match",
            description: "Create a simple menu system with match",
            starterCode: `# Use match to handle menu choices
choice = "coffee"

# Your match statement here
`,
            solution: `choice = "coffee"

match choice:
    case "coffee":
        print("☕ Coffee: $3.50")
    case "tea":
        print("🍵 Tea: $2.50")
    case "juice":
        print("🧃 Juice: $4.00")
    case _:
        print("❌ Not available")`,
            explanation: "Basic match with literal strings and wildcard default!"
        },
        {
            id: "ex2", difficulty: "Easy",
            title: "Exercise 2: OR Pattern",
            description: "Group similar values using OR (|)",
            starterCode: `# Match sizes: small (S/s), medium (M/m), large (L/l)
size = "M"

# Use OR pattern to handle variations
`,
            solution: `size = "M"

match size:
    case "S" | "s" | "small":
        oz = 12
        print(f"Small: \${oz}oz")
    case "M" | "m" | "medium":
        oz = 16
        print(f"Medium: \${oz}oz")
    case "L" | "l" | "large":
        oz = 20
        print(f"Large: \${oz}oz")
    case _:
        print("Invalid size")`,
            explanation: "OR patterns (|) let you match multiple values in one case!"
        },
        {
            id: "ex3", difficulty: "Easy",
            title: "Exercise 3: Guard Clauses",
            description: "Use guards to add conditions",
            starterCode: `# Categorize quantities: small (<10), medium (10-99), large (100+)
quantity = 50

# Use guards with match
`,
            solution: `quantity = 50

match quantity:
    case q if q <= 0:
        print("Invalid quantity")
    case q if q < 10:
        print(f"Small order: \${q} items")
    case q if q < 100:
        print(f"Medium order: \${q} items")
    case q if q >= 100:
        print(f"Bulk order: \${q} items, 10% off!")`,
            explanation: "Guards add conditions to patterns using 'if'!"
        },
        {
            id: "ex4", difficulty: "Easy",
            title: "Exercise 4: Tuple Matching",
            description: "Match coordinate points",
            starterCode: `# Match points: origin (0,0), x-axis, y-axis, other
point = (5, 0)

# Match the tuple structure
`,
            solution: `point = (5, 0)

match point:
    case (0, 0):
        print("Origin")
    case (x, 0):
        print(f"On X-axis at \${x}")
    case (0, y):
        print(f"On Y-axis at \${y}")
    case (x, y):
        print(f"Point at (\${x}, \${y})")`,
            explanation: "Tuple patterns destructure and capture values!"
        },
        {
            id: "ex5", difficulty: "Easy",
            title: "Exercise 5: List Matching",
            description: "Match list patterns",
            starterCode: `# Match cart: empty, one item, multiple items
cart = ["pizza", "burger"]

# Match list length and capture items
`,
            solution: `cart = ["pizza", "burger"]

match cart:
    case []:
        print("Empty cart")
    case [single]:
        print(f"One item: \${single}")
    case [first, second]:
        print(f"Two items: \${first}, \${second}")
    case [first, *rest]:
        print(f"First: \${first}, Rest: \${rest}")`,
            explanation: "List patterns match length and destructure items!"
        },
        {
            id: "ex6", difficulty: "Medium",
            title: "Exercise 6: Dict Matching",
            description: "Match dictionary patterns",
            starterCode: `# Match order data and extract fields
order = {"item": "pizza", "qty": 2, "urgent": True}

# Match and extract item and qty
`,
            solution: `order = {"item": "pizza", "qty": 2, "urgent": True}

match order:
    case {"urgent": True, "item": item}:
        print(f"⚡ URGENT: \${item}")
    case {"item": item, "qty": qty} if qty >= 10:
        print(f"📦 Bulk: \${qty}x \${item}")
    case {"item": item, "qty": qty}:
        print(f"✅ Order: \${qty}x \${item}")
    case _:
        print("Invalid order format")`,
            explanation: "Dict patterns match keys and extract values!"
        },
        {
            id: "ex7", difficulty: "Medium",
            title: "Exercise 7: Type Matching",
            description: "Match different types",
            starterCode: `# Handle different input types
values = [42, "hello", 3.14, True, None]

# Match each by type
`,
            solution: `values = [42, "hello", 3.14, True, None]

for val in values:
    match val:
        case int(n) if not isinstance(val, bool):
            print(f"\${val} → Integer: \${n * 2}")
        case str(s):
            print(f"\${val} → String: '{s.upper()}'")
        case float(f):
            print(f"\${val} → Float: \${f:.2f}")
        case bool(b):
            print(f"\${val} → Boolean: \${b}")
        case None:
            print(f"\${val} → None")`,
            explanation: "Type patterns check type and capture value!"
        },
        {
            id: "ex8", difficulty: "Medium",
            title: "Exercise 8: Command Parser",
            description: "Parse command-line style commands",
            starterCode: `# Parse commands like ["move", 10, 20], ["quit"], ["help"]
command = ["move", 15, 25]

# Match command structure
`,
            solution: `command = ["move", 15, 25]

match command:
    case ["quit"] | ["exit"]:
        print("Quitting...")
    case ["help"]:
        print("Commands: move X Y, attack TARGET, quit")
    case ["move", x, y]:
        print(f"Moving to (\${x}, \${y})")
    case ["attack", target]:
        print(f"Attacking \${target}")
    case ["pickup", *items]:
        print(f"Picking up: \${items}")
    case _:
        print("Unknown command")`,
            explanation: "List patterns perfect for parsing commands!"
        },
        {
            id: "ex9", difficulty: "Medium",
            title: "Exercise 9: Nested Patterns",
            description: "Match nested data structures",
            starterCode: `# Match nested structure
data = {"user": {"name": "Alex", "age": 21}, "role": "admin"}

# Extract nested values
`,
            solution: `data = {"user": {"name": "Alex", "age": 21}, "role": "admin"}

match data:
    case {"user": {"name": name, "age": age}, "role": "admin"}:
        print(f"Admin: \${name}, \${age} years old")
    case {"user": {"name": name}, "role": role}:
        print(f"\${role}: \${name}")
    case {"user": user}:
        print(f"User data: \${user}")
    case _:
        print("Unknown format")`,
            explanation: "Nest patterns to match deep structures!"
        },
        {
            id: "ex10", difficulty: "Medium",
            title: "Exercise 10: Star Pattern",
            description: "Use *rest to capture remaining items",
            starterCode: `# Capture head, tail, and middle of a list
numbers = [1, 2, 3, 4, 5, 6]

# Use *rest pattern
`,
            solution: `numbers = [1, 2, 3, 4, 5, 6]

match numbers:
    case []:
        print("Empty")
    case [single]:
        print(f"One: \${single}")
    case [first, *rest]:
        print(f"First: \${first}")
        print(f"Rest: \${rest}")

match numbers:
    case [first, *middle, last]:
        print(f"First: \${first}, Last: \${last}, Middle: \${middle}")`,
            explanation: "*rest captures remaining items in a list!"
        },
        {
            id: "ex11", difficulty: "Hard",
            title: "Exercise 11: HTTP Status Codes",
            description: "Match and categorize HTTP status codes",
            starterCode: `# Match status codes: 200s (success), 400s (client error), 500s (server error)
status = 404

# Use guards to categorize ranges
`,
            solution: `status = 404

match status:
    case 200:
        print("✅ OK")
    case s if 200 <= s < 300:
        print(f"✅ Success: \${s}")
    case 301 | 302:
        print(f"↪️ Redirect: \${s}")
    case 400:
        print("❌ Bad Request")
    case 404:
        print("❌ Not Found")
    case s if 400 <= s < 500:
        print(f"❌ Client Error: \${s}")
    case s if 500 <= s < 600:
        print(f"🔥 Server Error: \${s}")
    case _:
        print("Unknown status")`,
            explanation: "Use guards for range matching in match statements!"
        },
        {
            id: "ex12", difficulty: "Hard",
            title: "Exercise 12: JSON API Response",
            description: "Parse complex API responses",
            starterCode: `# Handle different API response formats
response = {"status": "success", "data": {"user": "alex", "score": 100}}

# Match and extract data
`,
            solution: `response = {"status": "success", "data": {"user": "alex", "score": 100}}

match response:
    case {"status": "error", "code": code, "message": msg}:
        print(f"Error \${code}: \${msg}")
    case {"status": "success", "data": {"user": user, "score": score}}:
        print(f"Success! User: \${user}, Score: \${score}")
    case {"status": "success", "data": data}:
        print(f"Success! Data: \${data}")
    case {"status": "pending", "eta": eta}:
        print(f"Pending... ETA: \${eta}s")
    case _:
        print("Unknown response format")`,
            explanation: "Nested dict patterns handle complex JSON!"
        },
        {
            id: "ex13", difficulty: "Hard",
            title: "Exercise 13: Class Pattern Matching",
            description: "Match custom classes",
            starterCode: `# Define Order class and match instances
class Order:
    def __init__(self, item, qty, priority="normal"):
        self.item = item
        self.qty = qty
        self.priority = priority

orders = [
    Order("pizza", 2, "urgent"),
    Order("burger", 15)
]

# Match and process each order
`,
            solution: `class Order:
    def __init__(self, item, qty, priority="normal"):
        self.item = item
        self.qty = qty
        self.priority = priority

orders = [
    Order("pizza", 2, "urgent"),
    Order("burger", 15)
]

for order in orders:
    match order:
        case Order(priority="urgent"):
            print(f"⚡ URGENT: \${order.item}")
        case Order(item=i, qty=q) if q >= 10:
            print(f"📦 Bulk: \${q}x \${i}, 10% off")
        case Order(item=i, qty=q):
            print(f"✅ Standard: \${q}x \${i}")`,
            explanation: "Class patterns match instances and extract attributes!"
        },
        {
            id: "ex14", difficulty: "Hard",
            title: "Exercise 14: State Machine",
            description: "Implement a game state machine",
            starterCode: `# States: menu, playing, paused, game_over
# Actions: start, pause, resume, quit
state = "menu"
action = "start"

# Implement state transitions
`,
            solution: `state = "menu"
action = "start"

transitions = {
    ("menu", "start"): "playing",
    ("playing", "pause"): "paused",
    ("paused", "resume"): "playing",
    ("playing", "quit"): "game_over",
    ("paused", "quit"): "menu",
    ("game_over", "restart"): "menu"
}

match (state, action):
    case ("menu", "start"):
        new_state = "playing"
        print("🎮 Starting game...")
    case ("playing", "pause"):
        new_state = "paused"
        print("⏸️ Paused")
    case ("paused", "resume"):
        new_state = "playing"
        print("▶️ Resuming...")
    case ("playing" | "paused", "quit"):
        new_state = "menu"
        print("🏠 Back to menu")
    case _:
        new_state = state
        print(f"❌ Can't '{action}' from '{state}'")

print(f"State: \${state} → \${new_state}")`,
            explanation: "Match tuples for state machine transitions!"
        },
        {
            id: "ex15", difficulty: "Hard",
            title: "Exercise 15: Calculator Parser",
            description: "Parse and evaluate calculator commands",
            starterCode: `# Parse: ["add", 5, 3], ["multiply", 4, 7], ["sqrt", 16]
expression = ["add", 10, 5]

# Evaluate the expression
`,
            solution: `import math

expression = ["add", 10, 5]

match expression:
    case ["add", a, b]:
        result = a + b
        print(f"\${a} + \${b} = \${result}")
    case ["subtract" | "sub", a, b]:
        result = a - b
        print(f"\${a} - \${b} = \${result}")
    case ["multiply" | "mul", a, b]:
        result = a * b
        print(f"\${a} * \${b} = \${result}")
    case ["divide" | "div", a, b] if b != 0:
        result = a / b
        print(f"\${a} / \${b} = \${result:.2f}")
    case ["power" | "pow", a, b]:
        result = a ** b
        print(f"\${a} ^ \${b} = \${result}")
    case ["sqrt", a] if a >= 0:
        result = math.sqrt(a)
        print(f"√\${a} = \${result:.2f}")
    case _:
        print("Invalid expression")`,
            explanation: "Match commands with varying argument counts!"
        },
        {
            id: "ex16", difficulty: "Hard",
            title: "Exercise 16: File Path Parser",
            description: "Parse different file path formats",
            starterCode: `# Parse paths: "/home/user/file.txt", "C:\\Users\\file.doc", "./local/file"
path = "/home/alex/documents/report.pdf"

# Extract components
`,
            solution: `path = "/home/alex/documents/report.pdf"

# Split path
parts = path.strip("/").split("/")
name = parts[-1] if parts else ""
name_parts = name.rsplit(".", 1)

match (parts, name_parts):
    case ([], _):
        print("Empty path")
    
    case (["home", user, *dirs], [filename, ext]):
        print(f"User: \${user}")
        print(f"Directories: \${'/'.join(dirs)}")
        print(f"File: \${filename}.\${ext}")
        print(f"Extension: \${ext}")
    
    case ([*dirs], [filename, ext]):
        print(f"Path: \${'/'.join(dirs)}")
        print(f"File: \${filename}.\${ext}")
    
    case ([*dirs], [filename]):
        print(f"Path: \${'/'.join(dirs)}")
        print(f"File (no ext): \${filename}")`,
            explanation: "Complex parsing with multiple destructuring!"
        },
        {
            id: "ex17", difficulty: "Hard",
            title: "Exercise 17: Config Validation",
            description: "Validate configuration dictionaries",
            starterCode: `# Validate config with required and optional fields
config = {
    "database": {"host": "localhost", "port": 5432},
    "debug": True
}

# Validate structure
`,
            solution: `config = {
    "database": {"host": "localhost", "port": 5432},
    "debug": True
}

match config:
    case {"database": {"host": host, "port": port}, "debug": debug}:
        if isinstance(port, int) and 1 <= port <= 65535:
            print(f"✅ Valid config")
            print(f"   DB: \${host}:\${port}")
            print(f"   Debug: \${debug}")
        else:
            print(f"❌ Invalid port: \${port}")
    
    case {"database": {"host": host}}:
        print(f"❌ Missing port for \${host}")
    
    case {"database": _}:
        print("❌ Missing host in database config")
    
    case _:
        print("❌ Missing database configuration")

# Additional validation
match config.get("cache"):
    case {"enabled": True, "ttl": ttl} if ttl > 0:
        print(f"✅ Cache enabled: \${ttl}s TTL")
    case {"enabled": False}:
        print("Cache disabled")
    case None:
        print("No cache config (using defaults)")`,
            explanation: "Use match for structured config validation!"
        },
        {
            id: "ex18", difficulty: "Hard",
            title: "Exercise 18: Event Router",
            description: "Route events to handlers based on type and data",
            starterCode: `# Route events with different structures
events = [
    {"type": "click", "x": 100, "y": 200, "button": "left"},
    {"type": "keypress", "key": "Enter"},
    {"type": "scroll", "delta": -50}
]

# Route each event
`,
            solution: `events = [
    {"type": "click", "x": 100, "y": 200, "button": "left"},
    {"type": "keypress", "key": "Enter"},
    {"type": "scroll", "delta": -50}
]

for event in events:
    print(f"Event: \${event}")
    
    match event:
        case {"type": "click", "x": x, "y": y, "button": "left"}:
            print(f"  → Left click at (\${x}, \${y})")
        
        case {"type": "click", "x": x, "y": y, "button": "right"}:
            print(f"  → Right click at (\${x}, \${y})")
        
        case {"type": "keypress", "key": "Enter" | "Return"}:
            print("  → Enter key pressed")
        
        case {"type": "keypress", "key": key}:
            print(f"  → Key pressed: \${key}")
        
        case {"type": "scroll", "delta": d} if d < 0:
            print(f"  → Scroll up: \${abs(d)} units")
        
        case {"type": "scroll", "delta": d} if d > 0:
            print(f"  → Scroll down: \${d} units")
        
        case _:
            print("  → Unknown event")
    
    print()`,
            explanation: "Event routing with pattern matching is very elegant!"
        },
        {
            id: "ex19", difficulty: "Hard",
            title: "Exercise 19: Tree Traversal",
            description: "Match and traverse tree structures",
            starterCode: `# Define simple tree nodes
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

tree = Node(10, Node(5), Node(15, Node(12), Node(20)))

# Match tree patterns
`,
            solution: `class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def describe_node(node):
    match node:
        case None:
            return "Empty"
        
        case Node(value=v, left=None, right=None):
            return f"Leaf: \${v}"
        
        case Node(value=v, left=left, right=None):
            return f"Node \${v} with left child only"
        
        case Node(value=v, left=None, right=right):
            return f"Node \${v} with right child only"
        
        case Node(value=v, left=left, right=right):
            return f"Node \${v} with both children"

tree = Node(10, Node(5), Node(15, Node(12), Node(20)))

print("Tree structure:")
print(f"Root: \${describe_node(tree)}")
print(f"Left: \${describe_node(tree.left)}")
print(f"Right: \${describe_node(tree.right)}")
print(f"Right-Left: \${describe_node(tree.right.left)}")
print(f"Right-Right: \${describe_node(tree.right.right)}")`,
            explanation: "Class patterns great for tree/graph structures!"
        },
        {
            id: "ex20", difficulty: "Hard",
            title: "Exercise 20: Complete Menu System",
            description: "Build Alex's complete restaurant ordering system",
            starterCode: `# Build complete menu system with:
# - Item selection
# - Size variations
# - Customizations
# - Quantity handling
# - Price calculation

order = {
    "item": "pizza",
    "size": "large",
    "toppings": ["pepperoni", "mushrooms"],
    "qty": 2
}

# Process the complete order
`,
            solution: `order = {
    "item": "pizza",
    "size": "large",
    "toppings": ["pepperoni", "mushrooms"],
    "qty": 2
}

# Price tables
base_prices = {
    "pizza": {"small": 8.99, "medium": 10.99, "large": 12.99},
    "burger": {"small": 5.99, "medium": 7.99, "large": 9.99},
    "pasta": {"small": 7.99, "medium": 9.99, "large": 11.99}
}

topping_price = 1.50

print("=" * 50)
print("🍕 ALEX'S RESTAURANT - ORDER PROCESSING")
print("=" * 50)
print()

match order:
    case {"item": item, "size": size, "qty": qty} if qty <= 0:
        print("❌ Invalid quantity")
    
    case {"item": item, "size": size, "toppings": toppings, "qty": qty}:
        # Get base price
        if item in base_prices and size in base_prices[item]:
            base = base_prices[item][size]
            topping_cost = len(toppings) * topping_price
            item_total = base + topping_cost
            total = item_total * qty
            
            print(f"Item: \${item.title()} (\${size})")
            print(f"Base price: $\${base:.2f}")
            print(f"Toppings (\${len(toppings)}): {', '.join(toppings)}")
            print(f"Topping cost: $\${topping_cost:.2f}")
            print(f"Item total: $\${item_total:.2f}")
            print(f"Quantity: \${qty}")
            print(f"=" * 50)
            print(f"TOTAL: $\${total:.2f}")
            
            if qty >= 5:
                discount = total * 0.10
                final = total - discount
                print(f"Bulk discount (10%): -$\${discount:.2f}")
                print(f"FINAL TOTAL: $\${final:.2f}")
        else:
            print(f"❌ Invalid item or size")
    
    case {"item": item, "size": size, "qty": qty}:
        # No toppings
        if item in base_prices and size in base_prices[item]:
            base = base_prices[item][size]
            total = base * qty
            print(f"\${qty}x \${item.title()} (\${size}): $\${total:.2f}")
    
    case _:
        print("❌ Invalid order format")

print("=" * 50)`,
            explanation: "Complete system combining all match features!"
        }
    ],

    summary: `
        <h3>🎉 Congratulations! You've Mastered Python Match Statements!</h3>
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4>What You've Learned</h4>
                <p style="font-size:15px;line-height:1.8;">
                    <strong>1. Basic Match:</strong> Syntax, literals, wildcards, OR patterns<br>
                    <strong>2. Guards:</strong> Adding conditions to patterns<br>
                    <strong>3. Structural Patterns:</strong> Tuples, lists, dicts<br>
                    <strong>4. Destructuring:</strong> Extracting values from patterns<br>
                    <strong>5. Class Patterns:</strong> Matching object instances<br>
                    <strong>6. When to Use:</strong> Match vs if...elif decision guide<br>
                    <strong>7. Best Practices:</strong> Pythonic pattern matching
                </p>
            </div>
        </div>

        <div class="tip-box">
            <div class="box-icon">🍕</div>
            <div class="box-content">
                <h4>Alex's Final Wisdom</h4>
                <p style="font-size:16px;line-height:1.9;">
                    "Match statements are Python's most elegant feature for handling multiple
                    cases! They're cleaner than long if...elif chains and more powerful with
                    pattern matching. Use them for dispatch, parsing, and validation!"
                </p>
                <p style="font-size:15px;margin-top:15px;">
                    <strong>Remember:</strong><br>
                    • Requires Python 3.10+<br>
                    • Put specific patterns before general ones<br>
                    • Wildcard (_) always goes last<br>
                    • Use for value dispatch and destructuring<br>
                    • Stick with if...elif for range checks
                </p>
            </div>
        </div>

        <div class="visual-container">
            <h4>🚀 Next Steps</h4>
            <p style="font-size:16px;line-height:1.9;">
                Now that you've mastered match statements, you're ready for:<br><br>
                <strong>• While Loops</strong> — Repeat code while a condition is True<br>
                <strong>• For Loops</strong> — Iterate over sequences<br>
                <strong>• List Comprehension</strong> — One-line loops<br>
                <strong>• Functions</strong> — Reusable code blocks
            </p>
        </div>
    `
};