// ⭐⭐⭐ PYTHON COMMENTS - Complete Topic Content ⭐⭐⭐

const comments = {
    title: "Python Comments",
    description: "Document Your Code Like a Pro",
    breadcrumb: ["Getting Started", "Python Comments"],
    
    sections: [
        {
            id: "what-are-comments",
            title: "What Are Comments?",
            content: `
                <h3>💬 What Are Comments?</h3>
                
                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">💡</div>
                        <h4 class="beginner-tip-title">Think of Comments Like Sticky Notes!</h4>
                    </div>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        Imagine you're writing a recipe book. Along with the recipe steps, you add sticky notes like:
                        <strong>"Mom's secret ingredient!"</strong> or <strong>"Don't overcook this part!"</strong>
                        These notes help YOU remember important details and help OTHERS understand your recipe better.
                    </p>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 10px;">
                        <strong>Comments in Python work exactly the same way!</strong> They're notes you write in your code 
                        that Python completely ignores. They're just for humans to read.
                    </p>
                </div>

                <h4>🎯 Why Are Comments Important?</h4>
                
                <div class="step-guide">
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Help Future You</h5>
                            <p>You write code today that makes perfect sense. Come back 2 weeks later? You might forget 
                            what you were thinking! Comments remind you of your thought process.</p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Help Other People</h5>
                            <p>When you work in teams, other programmers need to understand your code. Good comments 
                            make it much easier for them!</p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>Explain Complex Logic</h5>
                            <p>Sometimes code does complicated things. A simple comment can explain in plain English 
                            what's happening, making it crystal clear!</p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5>Temporarily Disable Code</h5>
                            <p>Want to test something without deleting your code? Comment it out! Python will skip 
                            those lines entirely.</p>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">🔍</div>
                    <div class="box-content">
                        <h4>Key Point to Remember</h4>
                        <p><strong>Python completely ignores comments!</strong> They don't affect how your program runs. 
                        They're invisible to Python but visible to programmers. Think of them as invisible ink that only 
                        humans can see!</p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# This is a comment - Python ignores this line!
print("Hello, World!")  # Python runs this line

# The comment above is invisible to Python
# But you can read it and understand what's happening!`,
                explanation: "Try running this code! Notice how Python only prints 'Hello, World!' and completely ignores the comments. The # symbol tells Python: 'Hey, this is a note for humans, skip it!'"
            }
        },

        {
            id: "single-line-comments",
            title: "Single-Line Comments",
            content: `
                <h3>📝 Single-Line Comments - The Hashtag Magic!</h3>
                
                <p style="font-size: 17px; line-height: 1.9;">
                    The most common type of comment in Python uses the <code>#</code> symbol (called a "hashtag" or "pound sign"). 
                    Everything after the <code>#</code> on that line is a comment!
                </p>

                <div class="step-guide">
                    <h4 style="color: var(--primary); margin-bottom: 20px;">🎨 How to Write Single-Line Comments:</h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Full-Line Comment</h5>
                            <p>The entire line is a comment - usually used to explain what comes next:</p>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
# Calculate the area of a rectangle
area = length * width</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Inline Comment</h5>
                            <p>Comment appears at the end of a code line - explains what that specific line does:</p>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
price = 100  # Price in dollars</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>Multiple Comments</h5>
                            <p>You can have as many comment lines as you want - each needs its own #:</p>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
# This is the first comment
# This is the second comment  
# You can write as many as you need!
print("Comments are useful!")</pre>
                        </div>
                    </div>
                </div>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎯</div>
                        <h4 class="beginner-tip-title">Real-World Story: Sarah's Shopping List</h4>
                    </div>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        Sarah is writing a program to calculate her shopping expenses. She uses comments to make 
                        her code super clear:
                    </p>
                    <pre style="background: #000; color: #00ff00; padding: 20px; border-radius: 8px; margin: 15px 0; font-size: 14px; line-height: 1.6;">
# Sarah's Weekly Shopping Budget Calculator

# Item prices
milk = 5.99      # Gallon of milk
bread = 3.50     # Loaf of bread  
eggs = 4.25      # Dozen eggs

# Calculate total
total = milk + bread + eggs  # Add all items

# Display result
print("Total:", total)  # Show the final amount</pre>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 15px;">
                        <strong>Why this is great:</strong> Anyone reading Sarah's code instantly knows what each number 
                        represents and what each line does. Even Sarah herself will understand it 6 months later!
                    </p>
                </div>
            `,
            interactiveExample: {
                code: `# This program calculates how many seconds in a day
# Created for beginners learning Python!

hours = 24        # Hours in a day
minutes = 60      # Minutes in an hour  
seconds = 60      # Seconds in a minute

# Calculate total seconds
total_seconds = hours * minutes * seconds

# Show the result
print("Seconds in a day:", total_seconds)`,
                explanation: "Run this code! See how comments make it easy to understand what's happening? Each variable is clearly labeled, and the calculation steps are explained. Try adding your own comments!"
            }
        },

        {
            id: "multi-line-comments",
            title: "Multi-Line Comments",
            content: `
                <h3>📚 Multi-Line Comments - For Longer Explanations</h3>
                
                <p style="font-size: 17px; line-height: 1.9;">
                    Sometimes you need to write longer comments that span multiple lines. While Python doesn't have 
                    a "official" multi-line comment, programmers use <strong>triple quotes</strong> 
                    (<code>"""</code> or <code>'''</code>) to achieve this!
                </p>

                <div class="info-box">
                    <div class="box-icon">⚡</div>
                    <div class="box-content">
                        <h4>Technical Note</h4>
                        <p>Triple quotes actually create a <strong>multi-line string</strong>, not technically a comment. 
                        BUT when Python sees a string that's not assigned to anything, it just ignores it - so it works 
                        exactly like a comment! This is a common Python convention.</p>
                    </div>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--primary); margin-bottom: 20px;">🎨 How to Write Multi-Line Comments:</h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Using Triple Double Quotes</h5>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
"""
This is a multi-line comment.
You can write as many lines as you want!
Python will ignore all of this.
Perfect for long explanations.
"""
print("Hello!")</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Using Triple Single Quotes</h5>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
'''
This also works!
You can use ''' instead of """
Both do the exact same thing.
Use whichever you prefer!
'''
print("World!")</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>Common Use: Program Headers</h5>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
"""
Program: Temperature Converter
Author: Your Name
Date: February 2026
Description: Converts Celsius to Fahrenheit
"""

celsius = 25
fahrenheit = (celsius * 9/5) + 32
print(fahrenheit)</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common Beginner Mistake!</h4>
                        <p><strong>Don't forget to close your multi-line comment!</strong> You need triple quotes at 
                        BOTH the start AND the end. If you forget the closing quotes, Python will think your actual 
                        code is part of the comment!</p>
                        <pre style="background: #fff3cd; color: #856404; padding: 12px; border-radius: 6px; margin-top: 10px;">
# ❌ WRONG - Missing closing quotes
"""
This is a comment
print("This won't work!")  # Python thinks this is still part of the comment!

# ✅ CORRECT - Properly closed
"""
This is a comment  
"""
print("This works!")  # Python sees this as real code</pre>
                    </div>
                </div>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">💡</div>
                        <h4 class="beginner-tip-title">When to Use Multi-Line vs Single-Line Comments?</h4>
                    </div>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <strong>Use Single-Line (#) when:</strong>
                    </p>
                    <ul style="margin-left: 20px; color: var(--text-primary);">
                        <li>Writing quick notes next to code lines</li>
                        <li>Explaining what a single line does</li>
                        <li>Temporarily disabling one line of code</li>
                    </ul>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 15px;">
                        <strong>Use Multi-Line (""") when:</strong>
                    </p>
                    <ul style="margin-left: 20px; color: var(--text-primary);">
                        <li>Adding program headers (author, date, description)</li>
                        <li>Explaining complex algorithms or logic</li>
                        <li>Temporarily disabling multiple lines of code</li>
                        <li>Writing detailed documentation</li>
                    </ul>
                </div>
            `,
            interactiveExample: {
                code: `"""
GAME SCORE CALCULATOR
=====================
This program helps track game scores.
It calculates the total score and determines
if the player reached the high score threshold.

Author: Python Student
Date: Today's Date
"""

# Player scores from 3 rounds
round1 = 150
round2 = 200  
round3 = 175

# Calculate total
total_score = round1 + round2 + round3

# Check if high score achieved
high_score_needed = 500

print("Total Score:", total_score)
print("High Score Needed:", high_score_needed)

# Show result
if total_score >= high_score_needed:
    print("🎉 High score achieved!")
else:
    print("Keep practicing!")`,
                explanation: "See how the multi-line comment at the top gives a nice overview of the program? It's like a title page! Then single-line comments explain the details. Try running it!"
            }
        },

        {
            id: "best-practices",
            title: "Comment Best Practices",
            content: `
                <h3>⭐ Writing GOOD Comments - The Professional Way</h3>
                
                <p style="font-size: 17px; line-height: 1.9;">
                    Not all comments are created equal! Some are super helpful, while others are actually 
                    <strong>bad</strong> and make code harder to read. Let's learn how to write <strong>GREAT</strong> comments!
                </p>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 20px;">✅ DO: Write Helpful Comments</h4>
                    
                    <div class="step-item" style="border-left-color: var(--success);">
                        <div class="step-number" style="background: var(--success);">1</div>
                        <div class="step-content">
                            <h5>Explain WHY, not WHAT</h5>
                            <p>Good code is self-explanatory about WHAT it does. Comments should explain WHY you're doing it:</p>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
# ❌ BAD - States the obvious
x = x + 1  # Add 1 to x

# ✅ GOOD - Explains the reason
x = x + 1  # Move to next customer in queue</pre>
                        </div>
                    </div>
                    
                    <div class="step-item" style="border-left-color: var(--success);">
                        <div class="step-number" style="background: var(--success);">2</div>
                        <div class="step-content">
                            <h5>Use Clear, Simple Language</h5>
                            <p>Write like you're talking to a friend who's learning Python:</p>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
# ❌ BAD - Too technical/vague
# Implement recursive factorial algorithm
result = factorial(n)

# ✅ GOOD - Clear and friendly
# Calculate 5! (5 × 4 × 3 × 2 × 1)
result = factorial(5)</pre>
                        </div>
                    </div>
                    
                    <div class="step-item" style="border-left-color: var(--success);">
                        <div class="step-number" style="background: var(--success);">3</div>
                        <div class="step-content">
                            <h5>Keep Comments Updated</h5>
                            <p>If you change your code, update the comments too! Outdated comments are worse than no comments:</p>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
# ❌ BAD - Comment doesn't match code
# Calculate sum of 10 numbers
total = sum(range(5))  # Only 5 numbers!

# ✅ GOOD - Comment matches code
# Calculate sum of first 5 numbers  
total = sum(range(5))</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">❌</div>
                    <div class="box-content">
                        <h4>DON'T: Common Comment Mistakes</h4>
                        <ul style="margin-left: 20px; margin-top: 10px; line-height: 1.8;">
                            <li><strong>Don't state the obvious:</strong> <code>x = 5 # Set x to 5</code> ← We can see that!</li>
                            <li><strong>Don't write novels:</strong> Keep comments concise and to the point</li>
                            <li><strong>Don't use comments to fix bad code:</strong> If you need a long comment to explain messy code, rewrite the code!</li>
                            <li><strong>Don't leave commented-out code forever:</strong> Either delete it or uncomment it</li>
                        </ul>
                    </div>
                </div>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎯</div>
                        <h4 class="beginner-tip-title">The Golden Rule of Comments</h4>
                    </div>
                    <p style="font-size: 18px; line-height: 1.8; color: var(--text-primary); font-weight: 600;">
                        "Your code should be so clear that it barely needs comments. When you DO write comments, 
                        they should add valuable context that the code alone can't convey!"
                    </p>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 15px;">
                        Think of comments like spices in cooking - a little bit enhances the flavor, but too much 
                        ruins the dish! 🍳
                    </p>
                </div>

                <div class="visual-container">
                    <h4>📊 Comment Quality Spectrum</h4>
                    <svg viewBox="0 0 800 300" style="max-width: 100%; height: auto;">
                        <!-- Background gradient -->
                        <defs>
                            <linearGradient id="qualityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style="stop-color:#ef4444;stop-opacity:1" />
                                <stop offset="50%" style="stop-color:#f59e0b;stop-opacity:1" />
                                <stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
                            </linearGradient>
                        </defs>
                        
                        <!-- Gradient bar -->
                        <rect x="50" y="100" width="700" height="40" fill="url(#qualityGradient)" rx="20"/>
                        
                        <!-- Labels -->
                        <text x="400" y="50" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            Comment Quality Guide
                        </text>
                        
                        <!-- Bad -->
                        <text x="120" y="180" text-anchor="middle" fill="#ef4444" font-size="18" font-weight="bold">
                            ❌ BAD
                        </text>
                        <text x="120" y="205" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            Obvious
                        </text>
                        <text x="120" y="225" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            Outdated
                        </text>
                        
                        <!-- Okay -->
                        <text x="400" y="180" text-anchor="middle" fill="#f59e0b" font-size="18" font-weight="bold">
                            📝 OKAY
                        </text>
                        <text x="400" y="205" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            Explains WHAT
                        </text>
                        <text x="400" y="225" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            Too wordy
                        </text>
                        
                        <!-- Great -->
                        <text x="680" y="180" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">
                            ✅ GREAT
                        </text>
                        <text x="680" y="205" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            Explains WHY
                        </text>
                        <text x="680" y="225" text-anchor="middle" fill="#e2e8f0" font-size="14">
                            Concise
                        </text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# ============================================
# STUDENT GRADE CALCULATOR
# ============================================

# Input: Test scores
math_score = 85
english_score = 92
science_score = 78

# Calculate average grade
# Why divide by 3.0? To ensure decimal result
average = (math_score + english_score + science_score) / 3.0

print("Average Grade:", round(average, 2))

# Determine letter grade
# Using standard US grading scale
if average >= 90:
    letter = "A"
elif average >= 80:
    letter = "B"
elif average >= 70:
    letter = "C"
else:
    letter = "Need to improve!"

print("Letter Grade:", letter)`,
                explanation: "Notice how the comments explain WHY things are done (like dividing by 3.0), not just WHAT the code does. The comments add context without being excessive. This is professional-quality commenting!"
            }
        },

        {
            id: "commenting-out-code",
            title: "Commenting Out Code",
            content: `
                <h3>🔧 Commenting Out Code - A Debugging Superpower!</h3>
                
                <p style="font-size: 17px; line-height: 1.9;">
                    One of the most useful tricks for programmers is <strong>"commenting out" code</strong> - 
                    turning working code into comments temporarily. This is super helpful when you're testing 
                    or debugging!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎮</div>
                        <h4 class="beginner-tip-title">Real-World Example: Video Game Testing</h4>
                    </div>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        Imagine you're making a video game. You have code for sound effects, graphics, 
                        and player movement. But you only want to test the movement right now without all 
                        the sounds playing!
                    </p>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 10px;">
                        <strong>Solution:</strong> Comment out the sound code! Python skips it, you test just 
                        the movement, then you can uncomment it later. No need to delete anything!
                    </p>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--primary); margin-bottom: 20px;">🎯 When to Comment Out Code:</h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Testing Different Approaches</h5>
                            <p>Try one method, comment it out, try another, see which works better:</p>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
# Method 1 - Using a loop
# for i in range(10):
#     print(i)

# Method 2 - Direct printing (testing this now)
print(0, 1, 2, 3, 4, 5, 6, 7, 8, 9)</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Finding Bugs</h5>
                            <p>If your program has an error, comment out sections to find which part is broken:</p>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
x = 10
y = 20
print(x + y)

# This line might be causing the error - comment it to test
# result = x / z  # z doesn't exist!

print("Program finished")</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5>Saving Code for Later</h5>
                            <p>Not ready to use some code yet, but don't want to delete it? Comment it out:</p>
                            <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
# Current simple version
print("Welcome!")

# Future advanced version (not ready yet)
# print("=" * 50)
# print("WELCOME TO THE PROGRAM")
# print("=" * 50)
# print("Loading...")</pre>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Pro Tip: Multi-Line Comment-Out</h4>
                        <p>To comment out many lines at once, use triple quotes!</p>
                        <pre style="background: #000; color: #00ff00; padding: 15px; border-radius: 8px; margin-top: 10px;">
"""
# All this code is now commented out
x = 100
y = 200
print(x + y)
result = x * y
print(result)
"""

print("Only this line runs!")</pre>
                        <p style="margin-top: 10px;">This is much faster than adding # to every line!</p>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Important Warning!</h4>
                        <p><strong>Don't leave commented-out code in your final program!</strong></p>
                        <p style="margin-top: 10px;">Commented-out code is great for testing, but before you finish your project:</p>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li><strong>Either uncomment it</strong> (if you need it)</li>
                            <li><strong>Or delete it completely</strong> (if you don't need it)</li>
                        </ul>
                        <p style="margin-top: 10px;">Leaving old commented-out code makes your program messy and confusing!</p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# Temperature Converter Program

celsius = 25

# Version 1: Simple conversion (currently active)
fahrenheit = (celsius * 9/5) + 32
print(f"{celsius}°C = {fahrenheit}°F")

# Version 2: Detailed conversion (testing later)
"""
fahrenheit = (celsius * 1.8) + 32
print("=" * 40)
print(f"Temperature Conversion")
print(f"Celsius: {celsius}°C")
print(f"Fahrenheit: {fahrenheit}°F") 
print("=" * 40)
"""

# Try uncommenting Version 2 and commenting out Version 1!
# See which format you like better!`,
                explanation: "This shows how to test different versions of code. Version 1 is active, Version 2 is commented out for later testing. You can easily switch between them!"
            }
        }
    ],

    practiceExercises: [
        {
            id: "ex1",
            difficulty: "Easy",
            title: "Exercise 1: Add Comments to Code",
            description: "Add helpful comments to this code that calculates the area of a rectangle.",
            instructions: `
                <p style="font-size: 16px; margin: 10px 0;">
                    The code below works perfectly, but it has <strong>no comments</strong>! 
                    Your job is to add comments to make it easier to understand.
                </p>
                <p style="font-size: 16px; margin: 10px 0;">
                    <strong>Add comments that explain:</strong>
                </p>
                <ul style="margin-left: 25px; font-size: 15px;">
                    <li>What the program does (at the top)</li>
                    <li>What each variable represents</li>
                    <li>What the calculation does</li>
                    <li>What the final print statement shows</li>
                </ul>
            `,
            starterCode: `length = 10
width = 5
area = length * width
print("Area:", area)`,
            solution: `# Rectangle Area Calculator
# This program calculates the area of a rectangle

length = 10  # Length of rectangle in meters
width = 5    # Width of rectangle in meters

# Calculate area (length × width)
area = length * width

# Display the result
print("Area:", area)  # Shows area in square meters`,
            explanation: "Great job! Notice how the comments explain WHAT each variable is and WHY we're doing the calculation. The comment at the top gives an overview of the whole program."
        },

        {
            id: "ex2",
            difficulty: "Easy",
            title: "Exercise 2: Fix Bad Comments",
            description: "Replace the bad comments with good, helpful comments.",
            instructions: `
                <p style="font-size: 16px; margin: 10px 0;">
                    This code has comments, but they're not helpful! They state the obvious instead 
                    of explaining WHY things are happening.
                </p>
                <p style="font-size: 16px; margin: 10px 0;">
                    <strong>Your task:</strong> Replace each comment with a better one that explains 
                    the PURPOSE or REASON for the code.
                </p>
            `,
            starterCode: `# Set age to 15
age = 15

# Check if age is greater than or equal to 18  
if age >= 18:
    # Print this message
    print("You can vote!")
else:
    # Print this other message
    print("Too young to vote")`,
            solution: `# Student Voting Eligibility Checker

age = 15  # Current age of the student

# Check if student meets voting age requirement (18+)
if age >= 18:
    print("You can vote!")  # Student is old enough
else:
    print("Too young to vote")  # Student must wait until 18`,
            explanation: "Much better! Now the comments explain WHY we're checking age (voting eligibility) rather than just repeating what the code obviously does. Always explain the REASON!"
        },

        {
            id: "ex3",
            difficulty: "Medium",
            title: "Exercise 3: Comment Out Debugging Code",
            description: "Use comments to disable the debugging messages while keeping the main program working.",
            instructions: `
                <p style="font-size: 16px; margin: 10px 0;">
                    This program calculates pizza cost, but it has lots of debugging print statements 
                    that show internal values. These are helpful during development but annoying for users!
                </p>
                <p style="font-size: 16px; margin: 10px 0;">
                    <strong>Your task:</strong> Comment out ONLY the debugging messages (the ones that 
                    show variable values). Keep the final result message active!
                </p>
            `,
            starterCode: `# Pizza Cost Calculator
pizzas = 3
cost_per_pizza = 12.99

print("Number of pizzas:", pizzas)
print("Cost per pizza:", cost_per_pizza)

total = pizzas * cost_per_pizza

print("Calculation:", pizzas, "*", cost_per_pizza)
print("Total Cost: $", total)`,
            solution: `# Pizza Cost Calculator
pizzas = 3
cost_per_pizza = 12.99

# Debug info (commented out for production)
# print("Number of pizzas:", pizzas)
# print("Cost per pizza:", cost_per_pizza)

total = pizzas * cost_per_pizza

# Debug calculation step (commented out)
# print("Calculation:", pizzas, "*", cost_per_pizza)

# Final result (keep this active!)
print("Total Cost: $", total)`,
            explanation: "Perfect! Now the user only sees the final result, not all the internal calculations. The debugging code is still there if you need it later - just uncomment it!"
        },

        {
            id: "ex4",
            difficulty: "Medium",
            title: "Exercise 4: Write a Documented Program",
            description: "Write a program that calculates your age in dog years, with proper comments throughout.",
            instructions: `
                <p style="font-size: 16px; margin: 10px 0;">
                    Create a program that:
                </p>
                <ul style="margin-left: 25px; font-size: 15px;">
                    <li>Has a multi-line comment header explaining what the program does</li>
                    <li>Stores your age in a variable (with a comment)</li>
                    <li>Multiplies your age by 7 to get "dog years" (with a comment explaining why 7)</li>
                    <li>Prints the result (with a comment)</li>
                </ul>
            `,
            starterCode: `# Write your age in dog years program here!
`,
            solution: `"""
DOG YEARS CALCULATOR
====================
This program converts human age to dog years.
Popular belief: 1 human year = 7 dog years
(This is a fun simplification!)
"""

# Input: User's current age
my_age = 16  # Replace with your actual age

# Calculate dog years (multiply by 7)
# Why 7? It's a rough estimate that dogs age faster than humans
dog_years = my_age * 7

# Display the result
print(f"Your age in dog years: {dog_years}")
print(f"If you were a dog, you'd be {dog_years} years old!")`,
            explanation: "Excellent! You've created a fully documented program with: a descriptive header, clear variable comments, and an explanation of the formula. This is professional-quality code documentation!"
        }
    ],

    summary: `
        <h3>🎯 Summary: Python Comments</h3>
        
        <div class="step-guide" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1));">
            <h4 style="color: var(--primary); margin-bottom: 20px;">📚 What You've Learned:</h4>
            
            <div class="step-item" style="background: var(--bg-card);">
                <div class="step-number" style="background: var(--primary);">1</div>
                <div class="step-content">
                    <h5>What Comments Are</h5>
                    <p>Comments are notes in your code that Python ignores - they're for humans only! 
                    They help you and others understand what your code does and why.</p>
                </div>
            </div>
            
            <div class="step-item" style="background: var(--bg-card);">
                <div class="step-number" style="background: var(--success);">2</div>
                <div class="step-content">
                    <h5>Single-Line Comments (#)</h5>
                    <p>Use # for quick notes on a single line. Perfect for explaining what individual lines do 
                    or labeling variables.</p>
                </div>
            </div>
            
            <div class="step-item" style="background: var(--bg-card);">
                <div class="step-number" style="background: var(--info);">3</div>
                <div class="step-content">
                    <h5>Multi-Line Comments (""")</h5>
                    <p>Use triple quotes for longer explanations. Great for program headers, detailed 
                    documentation, and commenting out multiple lines at once.</p>
                </div>
            </div>
            
            <div class="step-item" style="background: var(--bg-card);">
                <div class="step-number" style="background: var(--warning);">4</div>
                <div class="step-content">
                    <h5>Best Practices</h5>
                    <p>Write comments that explain WHY, not WHAT. Keep them clear, concise, and updated. 
                    Don't state the obvious or leave old commented-out code in your final program!</p>
                </div>
            </div>
            
            <div class="step-item" style="background: var(--bg-card);">
                <div class="step-number" style="background: var(--secondary);">5</div>
                <div class="step-content">
                    <h5>Commenting Out Code</h5>
                    <p>Temporarily disable code by adding # or wrapping it in """ """. Super useful for 
                    testing and debugging!</p>
                </div>
            </div>
        </div>

        <div class="beginner-tip" style="margin-top: 30px;">
            <div class="beginner-tip-header">
                <div class="beginner-tip-icon">🎓</div>
                <h4 class="beginner-tip-title">You're Now a Comments Expert!</h4>
            </div>
            <p style="font-size: 17px; line-height: 1.8; color: var(--text-primary);">
                <strong>Comments are like sticky notes for your code!</strong> Use them wisely and your programs 
                will be much easier to understand, maintain, and share with others.
            </p>
            <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 15px;">
                Remember: Good code needs few comments because it's clear. GREAT code has strategic comments 
                that add valuable context!
            </p>
        </div>

        <div class="info-box" style="margin-top: 25px;">
            <div class="box-icon">🚀</div>
            <div class="box-content">
                <h4>Ready for the Next Topic?</h4>
                <p>Now that you know how to document your code with comments, you're ready to learn about 
                <strong>Variables</strong> - how to store and use data in Python!</p>
                <p style="margin-top: 10px;">Click <strong>"Next"</strong> to continue your Python journey! 🐍</p>
            </div>
        </div>
    `
};


if (typeof module !== 'undefined' && module.exports) {
    module.exports = comments;
}
       