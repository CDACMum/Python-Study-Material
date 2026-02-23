// ==============================================================
// TOPIC TEMPLATE - Copy this to create new topics!
// ==============================================================
// 
// HOW TO USE:
// 1. Copy this entire file
// 2. Rename it (e.g., operators.js, lists.js, etc.)
// 3. Change "topicname" below to your topic name
// 4. Fill in your content
// 5. Save in js/ folder
// 6. Add <script src="js/yourtopic.js"></script> to HTML
// 7. Add loading code to window.onload
//
// ==============================================================

const topicname = {  // ← CHANGE THIS to operators, lists, etc.
    
    title: "Python Topic Name",  // ← The main title
    description: "Short description of the topic",  // ← Subtitle
    
    sections: [
        {
            id: "section-1",  // ← Unique ID (use topic-name-section-1)
            title: "📚 Section 1 Title",
            content: `
                <h3>📚 Section 1 Title</h3>
                
                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <span class="beginner-tip-icon">💡</span>
                        <h4 class="beginner-tip-title">For Beginners</h4>
                    </div>
                    <p>A simple analogy or explanation for complete beginners!</p>
                </div>

                <p>Your main explanation paragraph here. Use <strong>bold</strong> for emphasis.</p>

                <h4>Key Points:</h4>
                <ul>
                    <li>Point 1 - explanation</li>
                    <li>Point 2 - explanation</li>
                    <li>Point 3 - explanation</li>
                </ul>

                <div class="step-guide">
                    <h4>📝 Step-by-Step Guide</h4>
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5>Step 1 Title</h5>
                            <p>Detailed explanation of step 1</p>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5>Step 2 Title</h5>
                            <p>Detailed explanation of step 2</p>
                        </div>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# Your Python code example here
# Make it clear and well-commented

x = 10
y = 5

# Show the concept
result = x + y
print(f"Result: {result}")

# Add more examples
print("More explanation...")`,
                explanation: "Explain what this example demonstrates and encourage them to try it!"
            }
        },

        {
            id: "section-2",  // ← Second section
            title: "🔧 Section 2 Title",
            content: `
                <h3>🔧 Section 2 Title</h3>

                <p>More detailed content...</p>

                <div class="info-box">
                    <div class="box-icon">📖</div>
                    <div class="box-content">
                        <h4>Important Information</h4>
                        <p>Key information students need to know!</p>
                    </div>
                </div>

                <div class="tip-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Pro Tip!</h4>
                        <p>A helpful tip or best practice!</p>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common Mistake!</h4>
                        <p>A common error students make and how to avoid it!</p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# Another example
# Show a different aspect of the topic

print("Example code here")`,
                explanation: "What does this example teach?"
            }
        },

        // ← ADD MORE SECTIONS AS NEEDED! Just copy section-2 and modify
        
    ],

    practiceExercises: [
        {
            id: "exercise-1",  // ← Unique ID
            title: "Exercise 1: Exercise Title",
            difficulty: "Easy",  // ← Easy, Medium, or Hard
            description: "One-line description of what students will do.",
            instructions: `
                <p><strong>Task:</strong> Clear instructions for the exercise.</p>
                <ol>
                    <li>Do this first</li>
                    <li>Then do this</li>
                    <li>Finally this</li>
                </ol>
                <p><strong>Hints:</strong></p>
                <ul>
                    <li>Helpful hint 1</li>
                    <li>Helpful hint 2</li>
                </ul>
            `,
            starterCode: `# Starter code for students
# Include comments to guide them

# Step 1: Do something
result = 

# Step 2: Do something else


# Print the result
print(result)`,
            solution: `# Complete solution
# With detailed comments

# Step 1: Complete implementation
result = 42

# Step 2: More code
result = result * 2

# Print the result
print(f"Result: {result}")

# Additional explanation
print("This works because...")`,
            explanation: "Detailed explanation of WHY the solution works this way. Help them understand the concept!"
        },

        {
            id: "exercise-2",
            title: "Exercise 2: Harder Exercise",
            difficulty: "Medium",  // ← Medium difficulty
            description: "Another exercise description.",
            instructions: `
                <p><strong>Challenge:</strong> Make it more challenging!</p>
                <ol>
                    <li>Step 1</li>
                    <li>Step 2</li>
                    <li>Step 3</li>
                </ol>
            `,
            starterCode: `# Your starter code here

`,
            solution: `# Your solution here
# With comments explaining each part

`,
            explanation: "Why this solution works and what concept it demonstrates."
        }

        // ← ADD MORE EXERCISES AS NEEDED!
    ],

    summary: `
        <h2>🎉 Topic Mastered!</h2>
        
        <div class="tip-box">
            <div class="box-icon">✅</div>
            <div class="box-content">
                <h4>What You Learned:</h4>
                <ul>
                    <li>✅ Key concept 1</li>
                    <li>✅ Key concept 2</li>
                    <li>✅ Key concept 3</li>
                    <li>✅ Key concept 4</li>
                    <li>✅ Key concept 5</li>
                </ul>
            </div>
        </div>

        <div class="info-box">
            <div class="box-icon">🚀</div>
            <div class="box-content">
                <h4>Next Steps:</h4>
                <p>Now that you understand [this topic], you're ready to learn about [next topic]!</p>
            </div>
        </div>

        <div class="warning-box">
            <div class="box-icon">💡</div>
            <div class="box-content">
                <h4>Pro Tips to Remember:</h4>
                <ul>
                    <li>💡 Important tip 1</li>
                    <li>💡 Important tip 2</li>
                    <li>💡 Important tip 3</li>
                </ul>
            </div>
        </div>
    `
};


// ==============================================================
// AVAILABLE CSS CLASSES FOR STYLING:
// ==============================================================
//
// Tip Boxes:
//   .beginner-tip    - Green box for beginner tips
//   .tip-box         - Green box for helpful tips
//   .info-box        - Blue box for information
//   .warning-box     - Orange box for warnings
//   .question-box    - Pink box for Q&A format
//   .important-box   - Red box for critical info
//
// Step Guides:
//   .step-guide      - Container for step-by-step guides
//   .step-item       - Individual step
//   .step-number     - Numbered circle
//   .step-content    - Step text content
//
// Interactive:
//   .try-it-box      - Orange dashed box for "Try It"
//   .visual-container - Container for SVG diagrams
//
// Icons to use:
//   📚 📖 📝 💡 ⚠️ ✅ ❌ 🎯 🔧 🚀 💻 📊 🔢 🔤
//   Use appropriate emoji in titles!
//
// ==============================================================