// 🌟🌟🌟 PYTHON SYNTAX - ULTIMATE COMPLETE GUIDE 🌟🌟🌟
// The most comprehensive beginner's guide to Python syntax rules!

var syntax = {
    title: "Python Syntax",
    description: "Master the Rules of Writing Python Code",
    breadcrumb: ["Fundamentals", "Python Syntax"],
    
    sections: [
        {
            id: "syntax-intro",
            title: "Introduction to Python Syntax",
            content: `
                <h3>📝 What is Syntax?</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    <strong>Syntax</strong> is the set of rules that defines how to write valid Python code. 
                    Think of it as the grammar of programming!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">📚</div>
                        <h4 class="beginner-tip-title">Think: English Grammar vs Python Syntax!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        Just like English has grammar rules, Python has syntax rules:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>📖 <strong>English:</strong> Sentences end with a period.</li>
                        <li>🐍 <strong>Python:</strong> Statements execute top to bottom.</li>
                        <li>📖 <strong>English:</strong> Questions end with "?"</li>
                        <li>🐍 <strong>Python:</strong> Code blocks use indentation.</li>
                        <li>📖 <strong>English:</strong> Proper spelling matters.</li>
                        <li>🐍 <strong>Python:</strong> Exact spelling matters (case-sensitive!).</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 15px;">
                        <strong>Key Difference:</strong> Computers are <strong>extremely literal</strong>. 
                        One tiny mistake and your code won't run! 🎯
                    </p>
                </div>

                <div class="visual-container">
                    <h4>✅ Valid vs ❌ Invalid Python Code</h4>
                    <svg viewBox="0 0 900 550" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="550" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Syntax Makes or Breaks Code!
                        </text>
                        
                        <!-- Valid Code -->
                        <rect x="50" y="70" width="380" height="200" fill="#1e293b" stroke="#10b981" stroke-width="4" rx="12"/>
                        <text x="240" y="105" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">
                            ✅ VALID CODE
                        </text>
                        <text x="70" y="140" fill="#e2e8f0" font-size="15" font-family="monospace">name = "Alice"</text>
                        <text x="70" y="165" fill="#e2e8f0" font-size="15" font-family="monospace">age = 16</text>
                        <text x="70" y="190" fill="#e2e8f0" font-size="15" font-family="monospace">print("Hello")</text>
                        <text x="70" y="215" fill="#e2e8f0" font-size="15" font-family="monospace">if age &gt;= 13:</text>
                        <text x="90" y="240" fill="#e2e8f0" font-size="15" font-family="monospace">    print("Teen")</text>
                        <text x="240" y="260" text-anchor="middle" fill="#10b981" font-size="13">
                            Runs perfectly! ✨
                        </text>
                        
                        <!-- Invalid Code -->
                        <rect x="470" y="70" width="380" height="200" fill="#1e293b" stroke="#ef4444" stroke-width="4" rx="12"/>
                        <text x="660" y="105" text-anchor="middle" fill="#ef4444" font-size="22" font-weight="bold">
                            ❌ INVALID CODE
                        </text>
                        <text x="490" y="140" fill="#ef4444" font-size="15" font-family="monospace">Name = "Alice"</text>
                        <text x="730" y="140" fill="#cbd5e1" font-size="11">← Wrong case!</text>
                        <text x="490" y="165" fill="#ef4444" font-size="15" font-family="monospace">age = 16;</text>
                        <text x="730" y="165" fill="#cbd5e1" font-size="11">← No semicolon!</text>
                        <text x="490" y="190" fill="#ef4444" font-size="15" font-family="monospace">print('Hello")</text>
                        <text x="730" y="190" fill="#cbd5e1" font-size="11">← Mixed quotes!</text>
                        <text x="490" y="215" fill="#ef4444" font-size="15" font-family="monospace">if age &gt;= 13</text>
                        <text x="730" y="215" fill="#cbd5e1" font-size="11">← Missing colon!</text>
                        <text x="490" y="240" fill="#ef4444" font-size="15" font-family="monospace">print("Teen")</text>
                        <text x="730" y="240" fill="#cbd5e1" font-size="11">← No indent!</text>
                        <text x="660" y="260" text-anchor="middle" fill="#ef4444" font-size="13">
                            Won't run! 💥
                        </text>
                        
                        <!-- Rules Box -->
                        <rect x="50" y="290" width="800" height="240" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="325" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">
                            🎯 Python's Core Syntax Rules
                        </text>
                        
                        <text x="80" y="365" fill="#e2e8f0" font-size="16">
                            1️⃣ <tspan fill="#10b981" font-weight="bold">Case Sensitive</tspan> - "Name" ≠ "name"
                        </text>
                        <text x="80" y="395" fill="#e2e8f0" font-size="16">
                            2️⃣ <tspan fill="#3b82f6" font-weight="bold">Indentation Matters</tspan> - Use 4 spaces
                        </text>
                        <text x="80" y="425" fill="#e2e8f0" font-size="16">
                            3️⃣ <tspan fill="#f59e0b" font-weight="bold">No Semicolons</tspan> - Lines end naturally
                        </text>
                        <text x="80" y="455" fill="#e2e8f0" font-size="16">
                            4️⃣ <tspan fill="#ec4899" font-weight="bold">Colon for Blocks</tspan> - if, for, def need ":"
                        </text>
                        <text x="80" y="485" fill="#e2e8f0" font-size="16">
                            5️⃣ <tspan fill="#8b5cf6" font-weight="bold">Comments with #</tspan> - Explain your code
                        </text>
                        <text x="450" y="515" text-anchor="middle" fill="#f59e0b" font-size="15" style="font-style: italic;">
                            Follow these rules, and your code will work perfectly! 🚀
                        </text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">The #1 Beginner Mistake!</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px; font-size: 14px;">
# ❌ WRONG - Inconsistent indentation
if age >= 18:
  print("Adult")      # 2 spaces
    print("Can vote") # 4 spaces - ERROR!

# ✅ CORRECT - Consistent indentation
if age >= 18:
    print("Adult")     # 4 spaces
    print("Can vote")  # 4 spaces - Perfect!</pre>
                        <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                            <strong>Always use 4 spaces</strong> for indentation. Never mix spaces and tabs!
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# PYTHON SYNTAX BASICS DEMO!

print("=" * 70)
print("🎯 PYTHON SYNTAX DEMONSTRATION")
print("=" * 70)
print()

# Rule 1: Case Sensitivity
print("Rule 1: CASE SENSITIVITY")
name = "Alice"
Name = "Bob"  # Different variable!
print("name =", name)  # Alice
print("Name =", Name)  # Bob
print("Python sees these as DIFFERENT! ⚠️")
print()

# Rule 2: Indentation
print("Rule 2: INDENTATION")
age = 16
if age >= 13:
    print("You're a teenager!")  # 4 spaces indent
    print("Welcome!")             # 4 spaces indent
print("This is outside the if block")  # No indent
print()

# Rule 3: No Semicolons
print("Rule 3: NO SEMICOLONS")
x = 5      # No semicolon needed
y = 10     # Python knows where lines end
z = x + y
print("Result:", z)
print()

# Rule 4: Comments
print("Rule 4: COMMENTS")
# This is a comment - Python ignores it!
result = 100  # You can comment after code too
print("Result:", result)
print()

# Rule 5: Colons for Blocks
print("Rule 5: COLONS FOR BLOCKS")
for i in range(3):  # Colon here!
    print("Loop iteration:", i)  # Indented block
print()

print("=" * 70)
print("🎉 These are Python's fundamental rules!")
print("=" * 70)`,
                explanation: `🎯 <strong>Syntax Rules in Action!</strong><br><br>

<strong>What You Observed:</strong><br>
• Case sensitivity - "name" vs "Name"<br>
• Indentation creates code blocks<br>
• No semicolons needed<br>
• Comments explain code<br>
• Colons start blocks<br><br>

<strong>Remember:</strong><br>
Follow these rules and your code will always run! 🚀`
            }
        },

        {
            id: "indentation",
            title: "Indentation - Python's Unique Feature",
            content: `
                <h3>📐 Indentation: Python's Secret Sauce!</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    Unlike other languages that use curly braces <code>{}</code>, Python uses 
                    <strong>indentation</strong> to define code blocks. This makes code beautiful and readable!
                </p>

                <div class="visual-container">
                    <h4>📊 Indentation: Python vs Other Languages</h4>
                    <svg viewBox="0 0 900 600" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="600" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Why Indentation Makes Python Special
                        </text>
                        
                        <!-- Python Way -->
                        <rect x="50" y="70" width="380" height="220" fill="#1e293b" stroke="#10b981" stroke-width="4" rx="12"/>
                        <text x="240" y="105" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            🐍 PYTHON (Beautiful!)
                        </text>
                        <text x="70" y="140" fill="#e2e8f0" font-size="14" font-family="monospace">if age &gt;= 18:</text>
                        <text x="90" y="165" fill="#e2e8f0" font-size="14" font-family="monospace">    print("Adult")</text>
                        <text x="90" y="190" fill="#e2e8f0" font-size="14" font-family="monospace">    can_vote = True</text>
                        <text x="70" y="215" fill="#e2e8f0" font-size="14" font-family="monospace">else:</text>
                        <text x="90" y="240" fill="#e2e8f0" font-size="14" font-family="monospace">    print("Minor")</text>
                        <text x="90" y="265" fill="#e2e8f0" font-size="14" font-family="monospace">    can_vote = False</text>
                        
                        <!-- Java/C Way -->
                        <rect x="470" y="70" width="380" height="220" fill="#1e293b" stroke="#3b82f6" stroke-width="4" rx="12"/>
                        <text x="660" y="105" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">
                            ☕ JAVA (Cluttered)
                        </text>
                        <text x="490" y="140" fill="#e2e8f0" font-size="14" font-family="monospace">if (age &gt;= 18) {</text>
                        <text x="510" y="165" fill="#e2e8f0" font-size="14" font-family="monospace">    System.out.println("Adult");</text>
                        <text x="510" y="190" fill="#e2e8f0" font-size="14" font-family="monospace">    canVote = true;</text>
                        <text x="490" y="215" fill="#e2e8f0" font-size="14" font-family="monospace">} else {</text>
                        <text x="510" y="240" fill="#e2e8f0" font-size="14" font-family="monospace">    System.out.println("Minor");</text>
                        <text x="510" y="265" fill="#e2e8f0" font-size="14" font-family="monospace">    canVote = false;</text>
                        <text x="490" y="280" fill="#e2e8f0" font-size="14" font-family="monospace">}</text>
                        
                        <!-- Benefits Box -->
                        <rect x="50" y="310" width="800" height="270" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="345" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">
                            ✨ Why Python's Indentation is GENIUS
                        </text>
                        
                        <text x="80" y="385" fill="#e2e8f0" font-size="16">
                            1️⃣ <tspan fill="#10b981" font-weight="bold">More Readable</tspan> - No clutter from braces
                        </text>
                        <text x="100" y="410" fill="#cbd5e1" font-size="14">
                            Your eyes naturally see code structure!
                        </text>
                        
                        <text x="80" y="445" fill="#e2e8f0" font-size="16">
                            2️⃣ <tspan fill="#3b82f6" font-weight="bold">Forces Good Style</tspan> - Must indent properly
                        </text>
                        <text x="100" y="470" fill="#cbd5e1" font-size="14">
                            No messy, unreadable code possible!
                        </text>
                        
                        <text x="80" y="505" fill="#e2e8f0" font-size="16">
                            3️⃣ <tspan fill="#f59e0b" font-weight="bold">Less Typing</tspan> - No { } characters
                        </text>
                        <text x="100" y="530" fill="#cbd5e1" font-size="14">
                            Write code faster!
                        </text>
                        
                        <text x="450" y="565" text-anchor="middle" fill="#f59e0b" font-size="15" font-style="italic">
                            "Indentation is not just style—it's syntax!" - Python Philosophy
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        📏 Indentation Rules You MUST Know
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Always Use 4 Spaces</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# ✅ CORRECT - 4 spaces
if True:
    print("Indented with 4 spaces")
    
# ❌ WRONG - 2 spaces (inconsistent)
if True:
  print("Only 2 spaces")
  
# ❌ WRONG - Tab character
if True:
	print("Tab character - don't use!")</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Python Standard: <strong>Always 4 spaces</strong>, never tabs!
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Nested Indentation</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Each level adds 4 more spaces
if age >= 13:                    # 0 spaces (base)
    print("Teenager")           # 4 spaces (level 1)
    if age >= 18:               # 4 spaces (level 1)
        print("Adult too")      # 8 spaces (level 2)
        can_vote = True         # 8 spaces (level 2)
    print("Still teen block")   # 4 spaces (level 1)
print("Outside all blocks")     # 0 spaces (base)</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Each nested block = +4 spaces
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Indentation Creates Blocks</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# This is ONE block
if score >= 90:
    print("Grade: A")
    print("Excellent!")
    total = score + 10

# This creates SEPARATE blocks
if score >= 90:
    print("Grade: A")
print("This runs ALWAYS")  # Outside if block!</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Indentation determines what's inside/outside blocks!
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Common Indentation Errors</h5>
                            <pre style="background: #000; color: #f44; padding: 18px; border-radius: 8px; font-size: 14px;">
# ❌ ERROR 1: No indentation
if True:
print("IndentationError!")

# ❌ ERROR 2: Inconsistent indentation
if True:
    print("4 spaces")
      print("6 spaces - ERROR!")

# ❌ ERROR 3: Unexpected indent
print("Normal")
    print("IndentationError!")

# ✅ ALL CORRECT
if True:
    print("Correct!")
    print("Also correct!")
print("Outside block")</pre>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">Pro Tip: Set Up Your Editor!</h4>
                        <p style="font-size: 15px; line-height: 1.7;">
                            Most code editors can automatically insert 4 spaces when you press Tab:
                        </p>
                        <ul style="font-size: 14px; line-height: 1.7; margin-left: 20px;">
                            <li>✅ VSCode: Set "Tab Size" to 4, "Insert Spaces" to true</li>
                            <li>✅ PyCharm: Automatically configured for Python</li>
                            <li>✅ Sublime Text: Set "tab_size" to 4 in settings</li>
                        </ul>
                        <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                            This prevents most indentation errors! 🎯
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# INDENTATION MASTERY!

print("=" * 70)
print("📐 INDENTATION DEMONSTRATION")
print("=" * 70)
print()

# Example 1: Simple indentation
print("Example 1: Simple If Block")
age = 16

if age >= 13:
    print("  You're a teenager!")  # 4 spaces
    print("  Welcome to teens!")   # 4 spaces
print("This is outside the if block")  # 0 spaces
print()

# Example 2: Nested indentation
print("Example 2: Nested Blocks")
score = 95

if score >= 90:                       # 0 spaces
    print("  Grade: A")              # 4 spaces
    if score >= 95:                   # 4 spaces
        print("    Outstanding!")    # 8 spaces (nested!)
        bonus = 10                    # 8 spaces
    print("  Great work!")           # 4 spaces
print("Score processed")              # 0 spaces
print()

# Example 3: Multiple levels
print("Example 3: Multiple Indentation Levels")
x = 10

if x > 0:                            # Level 0
    print("  Positive number")      # Level 1
    if x > 5:                        # Level 1
        print("    Greater than 5") # Level 2
        if x > 8:                    # Level 2
            print("      Also > 8") # Level 3
print()

# Example 4: Loops with indentation
print("Example 4: Loops")
for i in range(3):                   # 0 spaces
    print("  Loop", i)              # 4 spaces
    print("  Still in loop")        # 4 spaces
print("Outside loop")                # 0 spaces
print()

print("=" * 70)
print("🎯 See how indentation controls code flow!")
print("=" * 70)`,
                explanation: `📐 <strong>Indentation Mastered!</strong><br><br>

<strong>Key Observations:</strong><br>
• 4 spaces per indentation level<br>
• Indented code runs as a block<br>
• Nested blocks = more indentation<br>
• Unindented code is outside blocks<br><br>

<strong>The Rule:</strong><br>
After a colon (:), indent the next line! 🎯`
            }
        },

        {
            id: "comments",
            title: "Comments - Explaining Your Code",
            content: `
                <h3>💬 Comments: Your Code's Documentation!</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    <strong>Comments</strong> are notes in your code that Python ignores. 
                    They help YOU and others understand what the code does!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">📝</div>
                        <h4 class="beginner-tip-title">Why Comments Are Essential!</h4>
                    </div>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        Imagine reading code you wrote 6 months ago without comments:
                    </p>
                    <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px; margin: 10px 0;">
x = 1.08
y = p * x
z = y + (y * 0.05)</pre>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <strong>What does this do??</strong> Now with comments:
                    </p>
                    <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px; margin: 10px 0;">
# Calculate final price with tax and tip
tax_rate = 1.08          # 8% sales tax
subtotal = price * tax_rate
total = subtotal + (subtotal * 0.05)  # Add 5% tip</pre>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <strong>Much clearer!</strong> Comments save time and confusion! 🎯
                    </p>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        💬 Types of Comments in Python
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Single-Line Comments</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# This is a single-line comment
# Python completely ignores this line

# Comment at the start of a line
name = "Alice"  # Comment after code

# You can use comments to explain complex logic
result = (price * 1.08) + 5  # Price + tax + shipping

# Multiple single-line comments
# can be used together
# to create longer explanations</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Use <code>#</code> for any comment. Everything after # is ignored!
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Multi-Line Comments (Docstrings)</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
"""
This is a multi-line comment.
It can span multiple lines.
Use triple quotes: ''' or """
"""

'''
Another way to write
multi-line comments.
Both work the same!
'''

def calculate_total(price):
    """
    Calculate total with tax and tip.
    
    Args:
        price: The base price
    
    Returns:
        The final total
    """
    tax = price * 0.08
    tip = price * 0.15
    return price + tax + tip</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Multi-line comments (docstrings) are great for function documentation!
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">When to Use Comments</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# ✅ GOOD: Explain WHY, not WHAT
# Use Pythagorean theorem to find distance
distance = sqrt(x**2 + y**2)

# ❌ BAD: States the obvious
# Add 1 to x
x = x + 1  # Don't state what's already clear

# ✅ GOOD: Explain complex logic
# Convert Fahrenheit to Celsius using formula: (F-32)*5/9
celsius = (fahrenheit - 32) * 5 / 9

# ✅ GOOD: Mark TODO items
# TODO: Add error handling for negative numbers
# TODO: Optimize this loop for large datasets

# ✅ GOOD: Explain workarounds
# Using sleep() because API has rate limit
time.sleep(1)</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Commenting Out Code</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Sometimes you want to temporarily disable code

# print("This won't run")  # Commented out for testing
print("This will run")

# Commenting out old code during debugging
# old_method()  # Replaced with new method below
new_method()

# Multiple lines can be commented
# if age >= 18:
#     print("Adult")
#     can_vote = True

# Better: Use proper version control instead of
# keeping old code as comments!</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Useful for testing, but don't leave commented code in final version!
                            </p>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Don't Over-Comment!</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px; font-size: 14px;">
# ❌ TOO MANY COMMENTS (Bad Practice)
# Set name to Alice
name = "Alice"  # This sets the name variable to Alice
# Set age to 16  
age = 16  # The age is 16
# Print the name
print(name)  # This prints the name

# ✅ GOOD AMOUNT (Best Practice)
# User profile data
name = "Alice"
age = 16
print(name)</pre>
                        <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                            Comment the <strong>why</strong>, not the obvious <strong>what</strong>!
                        </p>
                    </div>
                </div>

                <div class="visual-container">
                    <h4>📊 Comment Best Practices</h4>
                    <svg viewBox="0 0 900 400" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="400" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            What Makes a Good Comment?
                        </text>
                        
                        <!-- Good Comments -->
                        <rect x="50" y="70" width="380" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="240" y="100" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">✅ GOOD COMMENTS</text>
                        <text x="70" y="130" fill="#e2e8f0" font-size="14">• Explain WHY you did something</text>
                        <text x="70" y="150" fill="#e2e8f0" font-size="14">• Document complex algorithms</text>
                        <text x="70" y="170" fill="#e2e8f0" font-size="14">• Note known issues/limitations</text>
                        <text x="70" y="190" fill="#e2e8f0" font-size="14">• Mark TODOs and FIXMEs</text>
                        
                        <!-- Bad Comments -->
                        <rect x="470" y="70" width="380" height="130" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="10"/>
                        <text x="660" y="100" text-anchor="middle" fill="#ef4444" font-size="18" font-weight="bold">❌ BAD COMMENTS</text>
                        <text x="490" y="130" fill="#e2e8f0" font-size="14">• State the obvious</text>
                        <text x="490" y="150" fill="#e2e8f0" font-size="14">• Repeat the code in English</text>
                        <text x="490" y="170" fill="#e2e8f0" font-size="14">• Out-of-date information</text>
                        <text x="490" y="190" fill="#e2e8f0" font-size="14">• Misleading or wrong</text>
                        
                        <!-- Examples -->
                        <rect x="50" y="220" width="800" height="160" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="10"/>
                        <text x="450" y="250" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">
                            Examples
                        </text>
                        
                        <text x="70" y="280" fill="#10b981" font-size="14" font-weight="bold">✅ Good:</text>
                        <text x="70" y="300" fill="#e2e8f0" font-size="13" font-family="monospace">
                            # Using binary search for O(log n) performance
                        </text>
                        
                        <text x="70" y="330" fill="#ef4444" font-size="14" font-weight="bold">❌ Bad:</text>
                        <text x="70" y="350" fill="#e2e8f0" font-size="13" font-family="monospace">
                            # This adds 1 to x
                        </text>
                        <text x="70" y="365" fill="#e2e8f0" font-size="13" font-family="monospace">
                            x = x + 1  # ← Obvious from code!
                        </text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# COMMENTS DEMONSTRATION!
# This entire program is heavily commented to show you how!

print("=" * 70)
print("💬 COMMENTS IN ACTION")
print("=" * 70)
print()

# Example 1: Simple comments
print("Example 1: Basic Comments")
name = "Alice"  # Store the user's name
age = 16        # User's age in years
print("User:", name, "Age:", age)
print()

# Example 2: Explaining complex logic
print("Example 2: Explaining Logic")
# Calculate price with 8% tax and 15% tip
# Formula: price + (price * 0.08) + (price * 0.15)
base_price = 50.00
tax = base_price * 0.08      # 8% sales tax
tip = base_price * 0.15      # 15% service tip
total = base_price + tax + tip
print("Total bill: $" + str(round(total, 2)))
print()

# Example 3: Multi-line documentation
"""
The following code calculates the grade
based on a numeric score using standard
grading scale:
- 90+ = A
- 80+ = B
- 70+ = C
- Below 70 = F
"""
print("Example 3: Grade Calculator")
score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"  # Our score lands here
elif score >= 70:
    grade = "C"
else:
    grade = "F"
print("Score:", score, "→ Grade:", grade)
print()

# Example 4: TODO markers
print("Example 4: Future Improvements")
# TODO: Add input validation
# TODO: Handle negative numbers
# FIXME: Optimize this loop
numbers = [1, 2, 3, 4, 5]
total = sum(numbers)  # Works but could be faster
print("Sum:", total)
print()

# Example 5: Commenting out code
print("Example 5: Disabled Code")
# print("This line is commented out")
print("This line will run!")
# debug_mode = True  # Disabled for production
print()

print("=" * 70)
print("💡 Comments make code maintainable!")
print("=" * 70)`,
                explanation: `💬 <strong>Comments Mastered!</strong><br><br>

<strong>What You Learned:</strong><br>
• # for single-line comments<br>
• """ """ for multi-line comments<br>
• Explain WHY, not WHAT<br>
• Document complex logic<br>
• Use TODO/FIXME markers<br><br>

<strong>Golden Rule:</strong><br>
Good code needs few comments. Great comments explain the non-obvious! 🎯`
            }
        },

        {
            id: "statements",
            title: "Statements & Expressions",
            content: `
                <h3>📜 Statements: Python's Instructions!</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    A <strong>statement</strong> is a complete instruction that Python can execute. 
                    Think of it as a complete sentence!
                </p>

                <div class="visual-container">
                    <h4>📊 Statement vs Expression</h4>
                    <svg viewBox="0 0 900 450" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="450" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Statements vs Expressions
                        </text>
                        
                        <!-- Statements -->
                        <rect x="50" y="70" width="380" height="160" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="240" y="105" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            📜 STATEMENT
                        </text>
                        <text x="240" y="135" text-anchor="middle" fill="#e2e8f0" font-size="15">
                            Complete instruction
                        </text>
                        <text x="70" y="165" fill="#e2e8f0" font-size="14">Examples:</text>
                        <text x="70" y="185" fill="#e2e8f0" font-size="13" font-family="monospace">x = 5</text>
                        <text x="70" y="205" fill="#e2e8f0" font-size="13" font-family="monospace">print("Hello")</text>
                        <text x="70" y="220" fill="#cbd5e1" font-size="12" style="font-style: italic;">
                            Does something!
                        </text>
                        
                        <!-- Expressions -->
                        <rect x="470" y="70" width="380" height="160" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="660" y="105" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">
                            🎯 EXPRESSION
                        </text>
                        <text x="660" y="135" text-anchor="middle" fill="#e2e8f0" font-size="15">
                            Produces a value
                        </text>
                        <text x="490" y="165" fill="#e2e8f0" font-size="14">Examples:</text>
                        <text x="490" y="185" fill="#e2e8f0" font-size="13" font-family="monospace">2 + 3</text>
                        <text x="490" y="205" fill="#e2e8f0" font-size="13" font-family="monospace">"Hello" + "World"</text>
                        <text x="490" y="220" fill="#cbd5e1" font-size="12" style="font-style: italic;">
                            Returns something!
                        </text>
                        
                        <!-- Combined -->
                        <rect x="50" y="250" width="800" height="180" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="450" y="285" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">
                            🔄 Statements Contain Expressions
                        </text>
                        
                        <text x="70" y="320" fill="#e2e8f0" font-size="15" font-family="monospace">
                            result = 2 + 3
                        </text>
                        <text x="70" y="340" fill="#cbd5e1" font-size="13">
                            ↑ Statement   ↑ Expression
                        </text>
                        
                        <text x="70" y="370" fill="#e2e8f0" font-size="15" font-family="monospace">
                            print("Hello " + name)
                        </text>
                        <text x="70" y="390" fill="#cbd5e1" font-size="13">
                            ↑ Statement    ↑ Expression
                        </text>
                        
                        <text x="450" y="420" text-anchor="middle" fill="#f59e0b" font-size="14" style="font-style: italic;">
                            Statements DO things, Expressions ARE things!
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        📋 Types of Statements
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Assignment Statements</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Simple assignment
x = 5
name = "Alice"

# Multiple assignment
a, b, c = 1, 2, 3

# Augmented assignment
x += 1   # Same as: x = x + 1
y *= 2   # Same as: y = y * 2
z -= 3   # Same as: z = z - 3</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Print Statements</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Basic print
print("Hello World")

# Multiple arguments
print("Name:", name, "Age:", age)

# With separator
print("A", "B", "C", sep="-")  # A-B-C

# Without newline
print("Hello", end=" ")
print("World")  # Hello World (same line)</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Control Flow Statements</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# If statement
if age >= 18:
    print("Adult")

# For loop statement
for i in range(5):
    print(i)

# While loop statement
while count > 0:
    count -= 1

# Break/Continue
for i in range(10):
    if i == 5:
        break  # Exit loop
    if i % 2 == 0:
        continue  # Skip iteration</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Compound Statements</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Multiple statements on one line (avoid this!)
x = 5; y = 10; print(x + y)  # Works but ugly

# Better: One statement per line
x = 5
y = 10
print(x + y)

# Line continuation with \
total = 1 + 2 + 3 + \
        4 + 5 + 6

# Implicit continuation in brackets
numbers = [
    1, 2, 3,
    4, 5, 6
]</pre>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">Python Style: One Statement Per Line!</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px; font-size: 14px;">
# ❌ BAD: Multiple statements per line
x = 1; y = 2; z = 3; print(x, y, z)

# ✅ GOOD: One statement per line
x = 1
y = 2
z = 3
print(x, y, z)</pre>
                        <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                            Python values <strong>readability</strong>. One statement per line makes code clearer!
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# STATEMENTS & EXPRESSIONS DEMO!

print("=" * 70)
print("📜 STATEMENTS & EXPRESSIONS")
print("=" * 70)
print()

# Expressions (produce values)
print("EXPRESSIONS (produce values):")
print("2 + 3 =", 2 + 3)          # Expression: 2 + 3
print('"Hi " + "there":', "Hi " + "there")  # Expression: string concat
print("10 > 5:", 10 > 5)          # Expression: comparison
print()

# Assignment statements
print("ASSIGNMENT STATEMENTS:")
x = 5                    # Assignment statement
y = x + 3                # Assignment with expression
print("x =", x, "y =", y)

# Multiple assignment
a, b = 10, 20
print("a =", a, "b =", b)
print()

# Augmented assignment
print("AUGMENTED ASSIGNMENT:")
count = 5
print("count starts at:", count)
count += 1  # Same as count = count + 1
print("After count += 1:", count)
count *= 2  # Same as count = count * 2
print("After count *= 2:", count)
print()

# Print statements
print("PRINT STATEMENTS:")
name = "Alice"
age = 16
print("Simple:", name)
print("Multiple:", name, age)
print("With separator:", "A", "B", "C", sep="-")
print()

# Control flow statements
print("CONTROL FLOW:")
for i in range(3):
    print("Loop iteration:", i)
print()

# Compound expressions
print("COMPOUND EXPRESSIONS:")
result = (10 + 5) * 2 - 3  # Complex expression
print("(10 + 5) * 2 - 3 =", result)
print()

print("=" * 70)
print("🎯 Statements execute, Expressions evaluate!")
print("=" * 70)`,
                explanation: `📜 <strong>Statements Mastered!</strong><br><br>

<strong>Key Concepts:</strong><br>
• Statements = complete instructions<br>
• Expressions = produce values<br>
• Statements contain expressions<br>
• One statement per line (best practice)<br><br>

<strong>Remember:</strong><br>
Every line of code is a statement! 🎯`
            }
        },

        {
            id: "naming-conventions",
            title: "Naming Conventions",
            content: `
                <h3>🏷️ Naming Things in Python!</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    Python has specific rules for naming variables, functions, and other identifiers. 
                    Follow these to write professional, readable code!
                </p>

                <div class="visual-container">
                    <h4>📋 Naming Rules & Conventions</h4>
                    <svg viewBox="0 0 900 650" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="650" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Python Naming Guide
                        </text>
                        
                        <!-- Valid Names -->
                        <rect x="50" y="70" width="380" height="250" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="240" y="105" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            ✅ VALID NAMES
                        </text>
                        <text x="70" y="140" fill="#e2e8f0" font-size="14" font-family="monospace">name</text>
                        <text x="70" y="165" fill="#e2e8f0" font-size="14" font-family="monospace">user_age</text>
                        <text x="70" y="190" fill="#e2e8f0" font-size="14" font-family="monospace">total_price</text>
                        <text x="70" y="215" fill="#e2e8f0" font-size="14" font-family="monospace">count2</text>
                        <text x="70" y="240" fill="#e2e8f0" font-size="14" font-family="monospace">_private</text>
                        <text x="70" y="265" fill="#e2e8f0" font-size="14" font-family="monospace">MAX_SIZE</text>
                        <text x="240" y="300" text-anchor="middle" fill="#10b981" font-size="13" font-style="italic">
                            All follow Python rules!
                        </text>
                        
                        <!-- Invalid Names -->
                        <rect x="470" y="70" width="380" height="250" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="12"/>
                        <text x="660" y="105" text-anchor="middle" fill="#ef4444" font-size="20" font-weight="bold">
                            ❌ INVALID NAMES
                        </text>
                        <text x="490" y="140" fill="#ef4444" font-size="14" font-family="monospace">2name</text>
                        <text x="690" y="140" fill="#cbd5e1" font-size="11">Can't start with number</text>
                        <text x="490" y="165" fill="#ef4444" font-size="14" font-family="monospace">user-age</text>
                        <text x="690" y="165" fill="#cbd5e1" font-size="11">No hyphens!</text>
                        <text x="490" y="190" fill="#ef4444" font-size="14" font-family="monospace">total price</text>
                        <text x="690" y="190" fill="#cbd5e1" font-size="11">No spaces!</text>
                        <text x="490" y="215" fill="#ef4444" font-size="14" font-family="monospace">class</text>
                        <text x="690" y="215" fill="#cbd5e1" font-size="11">Reserved keyword!</text>
                        <text x="490" y="240" fill="#ef4444" font-size="14" font-family="monospace">@name</text>
                        <text x="690" y="240" fill="#cbd5e1" font-size="11">No special chars!</text>
                        <text x="490" y="265" fill="#ef4444" font-size="14" font-family="monospace">for</text>
                        <text x="690" y="265" fill="#cbd5e1" font-size="11">Reserved keyword!</text>
                        <text x="660" y="300" text-anchor="middle" fill="#ef4444" font-size="13" font-style="italic">
                            Will cause errors!
                        </text>
                        
                        <!-- Rules Box -->
                        <rect x="50" y="340" width="800" height="290" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="375" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">
                            📏 The Rules You MUST Follow
                        </text>
                        
                        <text x="80" y="415" fill="#e2e8f0" font-size="16">
                            1️⃣ Must start with a <tspan fill="#10b981" font-weight="bold">letter (a-z, A-Z) or underscore (_)</tspan>
                        </text>
                        <text x="100" y="435" fill="#cbd5e1" font-size="13">✅ name, _private ❌ 2name</text>
                        
                        <text x="80" y="465" fill="#e2e8f0" font-size="16">
                            2️⃣ Can contain <tspan fill="#3b82f6" font-weight="bold">letters, numbers, underscores</tspan>
                        </text>
                        <text x="100" y="485" fill="#cbd5e1" font-size="13">✅ user_age2 ❌ user-age, user age</text>
                        
                        <text x="80" y="515" fill="#e2e8f0" font-size="16">
                            3️⃣ <tspan fill="#f59e0b" font-weight="bold">Case sensitive</tspan> - name ≠ Name
                        </text>
                        <text x="100" y="535" fill="#cbd5e1" font-size="13">name, Name, NAME are all different!</text>
                        
                        <text x="80" y="565" fill="#e2e8f0" font-size="16">
                            4️⃣ Can't use <tspan fill="#ec4899" font-weight="bold">reserved keywords</tspan>
                        </text>
                        <text x="100" y="585" fill="#cbd5e1" font-size="13">❌ if, for, while, class, def, return</text>
                        
                        <text x="450" y="615" text-anchor="middle" fill="#f59e0b" font-size="15" font-style="italic">
                            Break these rules = SyntaxError! 💥
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        🎨 Python Naming Styles (PEP 8)
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">snake_case (Variables & Functions)</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# ✅ Use snake_case for variables and functions
user_name = "Alice"
total_price = 99.99
item_count = 5

def calculate_total(price, tax):
    return price + (price * tax)

def get_user_data():
    return user_data</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>snake_case</strong> = lowercase words separated by underscores
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">UPPER_CASE (Constants)</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# ✅ Use UPPER_CASE for constants
MAX_SIZE = 100
DEFAULT_TIMEOUT = 30
PI = 3.14159
API_KEY = "abc123"

# Constants shouldn't change
TAX_RATE = 0.08</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>UPPER_CASE</strong> = all caps for values that won't change
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">PascalCase (Classes)</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# ✅ Use PascalCase for class names
class UserAccount:
    pass

class ShoppingCart:
    pass

class DataProcessor:
    pass

# Each word starts with capital
class BankAccount:
    pass</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>PascalCase</strong> = each word capitalized, no underscores
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Descriptive Names</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# ❌ BAD: Unclear names
x = 10
y = 5
z = x * y

# ✅ GOOD: Clear, descriptive names
price = 10
quantity = 5
total = price * quantity

# ❌ BAD: Too short
n = "Alice"
a = 16

# ✅ GOOD: Meaningful
name = "Alice"
age = 16</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Names should be <strong>clear and meaningful</strong>!
                            </p>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Reserved Keywords - Don't Use These!</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px; font-size: 14px;">
# ❌ These are reserved - DON'T USE as names!
and, as, assert, break, class, continue, def, del
elif, else, except, False, finally, for, from, global
if, import, in, is, lambda, None, nonlocal, not
or, pass, raise, return, True, try, while, with, yield

# ❌ Will cause SyntaxError:
for = 5        # ERROR!
class = "A"    # ERROR!
if = True      # ERROR!</pre>
                        <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                            Python reserves these words for its own use!
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# NAMING CONVENTIONS DEMO!

print("=" * 70)
print("🏷️ PYTHON NAMING CONVENTIONS")
print("=" * 70)
print()

# Example 1: snake_case for variables
print("1️⃣ SNAKE_CASE (variables & functions):")
user_name = "Alice"
user_age = 16
total_price = 99.99
print("user_name:", user_name)
print("user_age:", user_age)
print("total_price:", total_price)
print()

# Example 2: UPPER_CASE for constants
print("2️⃣ UPPER_CASE (constants):")
MAX_USERS = 100
DEFAULT_TIMEOUT = 30
PI = 3.14159
print("MAX_USERS:", MAX_USERS)
print("DEFAULT_TIMEOUT:", DEFAULT_TIMEOUT)
print("PI:", PI)
print()

# Example 3: Good vs Bad names
print("3️⃣ DESCRIPTIVE vs UNCLEAR:")
# Bad names
x = 10
y = 5
z = x * y
print("Bad: x * y =", z, "(What does this mean?)")

# Good names
price = 10
quantity = 5
total = price * quantity
print("Good: price * quantity =", total, "(Clear meaning!)")
print()

# Example 4: Case sensitivity
print("4️⃣ CASE SENSITIVITY:")
name = "Alice"
Name = "Bob"
NAME = "Charlie"
print("name:", name)
print("Name:", Name)
print("NAME:", NAME)
print("All different variables! ⚠️")
print()

# Example 5: Valid vs Invalid
print("5️⃣ VALID NAMES:")
_private = "hidden"
count2 = 10
data_set = [1, 2, 3]
print("_private:", _private)
print("count2:", count2)
print("data_set:", data_set)
print()

print("=" * 70)
print("🎯 Follow naming conventions for professional code!")
print("=" * 70)`,
                explanation: `🏷️ <strong>Naming Conventions Mastered!</strong><br><br>

<strong>Quick Reference:</strong><br>
• <strong>snake_case</strong> → variables, functions<br>
• <strong>UPPER_CASE</strong> → constants<br>
• <strong>PascalCase</strong> → classes<br>
• Be <strong>descriptive</strong>!<br>
• Avoid <strong>reserved keywords</strong><br><br>

<strong>Pro Tip:</strong><br>
Good names make code self-documenting! 📚`
            }
        }
    ],

    practiceExercises: [
        {
            id: "ex1",
            difficulty: "Easy",
            title: "Exercise 1: Fix Indentation",
            description: "Fix the indentation errors in this code!",
            starterCode: `# Fix the indentation!

age = 16

if age >= 13:
print("Teenager")
print("Welcome")

print("Done")
`,
            solution: `# Fixed Indentation - SOLUTION

age = 16

if age >= 13:
    print("Teenager")  # Fixed: 4 spaces
    print("Welcome")   # Fixed: 4 spaces

print("Done")  # Correct: no indent`,
            explanation: "Perfect! Code blocks need 4-space indentation after colons! 📐"
        },

        {
            id: "ex2",
            difficulty: "Easy",
            title: "Exercise 2: Add Comments",
            description: "Add helpful comments to this code!",
            starterCode: `price = 50
tax = price * 0.08
total = price + tax
print(total)
`,
            solution: `# Shopping Calculator - SOLUTION

# Base price of item
price = 50

# Calculate 8% sales tax
tax = price * 0.08

# Calculate final total
total = price + tax

# Display final price
print(total)`,
            explanation: "Great! Comments explain WHY, not just WHAT! 💬"
        },

        {
            id: "ex3",
            difficulty: "Medium",
            title: "Exercise 3: Fix Naming",
            description: "Rename variables to follow Python conventions!",
            starterCode: `# Fix these variable names!

2name = "Alice"
user-age = 16
total price = 99.99
Class = "A"

# Print them
`,
            solution: `# Fixed Naming - SOLUTION

# Following snake_case convention
user_name = "Alice"  # Changed from 2name
user_age = 16        # Changed from user-age
total_price = 99.99  # Changed from total price
grade = "A"          # Changed from Class (reserved word)

# Print them
print("Name:", user_name)
print("Age:", user_age)
print("Price:", total_price)
print("Grade:", grade)`,
            explanation: "Excellent! Now following Python naming conventions! 🏷️"
        },

        {
            id: "ex4",
            difficulty: "Medium",
            title: "Exercise 4: Proper Statements",
            description: "Rewrite this on separate lines!",
            starterCode: `# Too many statements on one line!

x = 5; y = 10; z = x + y; print(z)

# Rewrite properly:
`,
            solution: `# Proper Statements - SOLUTION

# One statement per line (Python style)
x = 5
y = 10
z = x + y
print(z)

# Much more readable!`,
            explanation: "Perfect! One statement per line = readable code! 📜"
        },

        {
            id: "ex5",
            difficulty: "Hard",
            title: "Exercise 5: Complete Syntax Example",
            description: "Create a properly formatted program!",
            starterCode: `# Create a program that:
# 1. Uses proper indentation
# 2. Has meaningful comments
# 3. Follows naming conventions
# 4. Uses proper statements

# Calculate student grade

`,
            solution: `# Student Grade Calculator - SOLUTION

# Student information
student_name = "Alice"
test_score = 85

# Constants for grading scale
GRADE_A_MIN = 90
GRADE_B_MIN = 80
GRADE_C_MIN = 70

# Calculate grade based on score
if test_score >= GRADE_A_MIN:
    final_grade = "A"
    message = "Excellent!"
elif test_score >= GRADE_B_MIN:
    final_grade = "B"
    message = "Good job!"
elif test_score >= GRADE_C_MIN:
    final_grade = "C"
    message = "Keep working!"
else:
    final_grade = "F"
    message = "Need improvement"

# Display results
print("Student:", student_name)
print("Score:", test_score)
print("Grade:", final_grade)
print("Feedback:", message)`,
            explanation: "AMAZING! Perfect syntax, naming, indentation, and comments! 🌟"
        }
    ],

    summary: `
        <h3>🎉 Python Syntax Mastered!</h3>
        
        <div class="info-box">
            <div class="box-icon">🎓</div>
            <div class="box-content">
                <h4 style="font-size: 20px;">What You've Mastered</h4>
                <ul style="font-size: 15px; line-height: 1.7; margin-left: 20px;">
                    <li>✅ Python's core syntax rules</li>
                    <li>✅ Indentation (4 spaces, code blocks)</li>
                    <li>✅ Comments (# and """ """)</li>
                    <li>✅ Statements vs Expressions</li>
                    <li>✅ Naming conventions (snake_case, UPPER_CASE)</li>
                    <li>✅ Best practices for readable code</li>
                </ul>
                <p style="font-size: 17px; line-height: 1.8; margin-top: 15px; font-weight: bold; color: var(--success);">
                    Next Step: Click "Variables" to learn data storage! →
                </p>
            </div>
        </div>
    `
};

console.log("✅ Python Syntax module loaded!");