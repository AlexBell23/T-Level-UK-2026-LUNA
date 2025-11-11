// API endpoint
const API_URL = 'https://dyba2y06fc.execute-api.eu-north-1.amazonaws.com/ai/chat';

// Get username from sessionStorage
const username = sessionStorage.getItem('user_name');

// Check if user is logged in
if (!username) {
    // User not logged in - show message and disable chatbot
    const messageContainer = document.getElementById('messageContainer');
    const footer = document.getElementById('footer');
    
    messageContainer.innerHTML = `
        <div style="text-align: center; padding: 40px 20px;">
            <p id="not-signedin" style="font-size: 18px; margin-bottom: 20px;">
                Please sign in to use the T-Level Chatbot
            </p>
            <button onclick="document.getElementById('sign_in_nav').click()" 
                    style="background-color: #FF9900; color: white; border: none; 
                           padding: 12px 24px; border-radius: 8px; cursor: pointer; 
                           font-size: 16px; font-weight: bold;">
                Sign In
            </button>
        </div>
    `;
    
    // Disable input
    document.getElementById('enterquestion').disabled = true;
    document.getElementById('textoutput').disabled = true;
    document.getElementById('enterquestion').placeholder = "Please sign in to chat...";
    
    // Stop execution
    throw new Error("User not logged in");
}

// Track if we're currently waiting for a response
let isWaitingForResponse = false;

async function displaytext() {
    const message = document.getElementById("enterquestion").value.trim();
    
    if (message !== "" && !isWaitingForResponse) {
        const messageContainer = document.getElementById('messageContainer');

        // Create user message
        const userMessageGroup = document.createElement("div");
        userMessageGroup.className = "message-group user-message";

        const userAvatar = document.createElement("div");
        userAvatar.className = "user-avatar";
        userAvatar.textContent = username;
        
        const userBubble = document.createElement("div");
        userBubble.className = "message-bubble user-bubble";
        userBubble.textContent = message;
        
        userMessageGroup.appendChild(userBubble);
        userMessageGroup.appendChild(userAvatar);
        
        messageContainer.appendChild(userMessageGroup);
        
        // Clear input
        document.getElementById("enterquestion").value = "";
        
        // Scroll to bottom
        messageContainer.scrollTop = messageContainer.scrollHeight;
        
        // Set loading state
        isWaitingForResponse = true;
        
        // Show loading message
        const loadingId = addBotMessage("Thinking...");
        
        try {
            // Call AI API
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    message: message
                })
            });

            const data = await response.json();

            // Remove loading message
            const loadingElement = document.getElementById(loadingId);
            if (loadingElement) {
                loadingElement.remove();
            }

            // Add AI response
            if (response.ok && data.response) {
                addBotMessage(data.response);
            } else {
                addBotMessage("Sorry, I encountered an error. Please try again. " + (data.error || ''));
            }
        } catch (error) {
            console.error('Error:', error);
            
            // Remove loading message
            const loadingElement = document.getElementById(loadingId);
            if (loadingElement) {
                loadingElement.remove();
            }
            
            addBotMessage("Sorry, I could not connect to the chatbot. Please check your connection and try again.");
        } finally {
            // Reset loading state
            isWaitingForResponse = false;
        }
    }
}

function addBotMessage(message) {
    const messageContainer = document.getElementById('messageContainer');
    
    // Create unique ID for this message
    const messageId = `msg-${Date.now()}-${Math.random()}`;
    
    // Create bot message
    const botMessageGroup = document.createElement("div");
    botMessageGroup.id = messageId;
    botMessageGroup.className = "message-group bot-message";
    
    const botAvatar = document.createElement("div");
    botAvatar.className = "bot-avatar";
    botAvatar.textContent = "Peccy";
    
    const botBubble = document.createElement("div");
    botBubble.className = "message-bubble bot-bubble";
    
    // Format the message with HTML
    botBubble.innerHTML = formatAIMessage(message);
    
    botMessageGroup.appendChild(botAvatar);
    botMessageGroup.appendChild(botBubble);
    
    messageContainer.appendChild(botMessageGroup);
    
    // Scroll to bottom
    messageContainer.scrollTop = messageContainer.scrollHeight;
    
    // Return the ID so we can remove it later (for loading messages)
    return messageId;
}

// Format AI messages with proper HTML - HANDLES NESTED LISTS
function formatAIMessage(text) {
    // Escape HTML first to prevent XSS
    const div = document.createElement('div');
    div.textContent = text;
    text = div.innerHTML;
    
    // Convert **bold** to <strong>
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Split into lines
    let lines = text.split('\n');
    let result = [];
    let inOrderedList = false;
    let currentListItem = [];
    let inNestedBullets = false;
    let nestedBullets = [];
    
    const closeNestedBullets = () => {
        if (inNestedBullets && nestedBullets.length > 0) {
            currentListItem.push('<ul>');
            nestedBullets.forEach(bullet => {
                currentListItem.push('<li>' + bullet + '</li>');
            });
            currentListItem.push('</ul>');
            nestedBullets = [];
            inNestedBullets = false;
        }
    };
    
    const closeCurrentListItem = () => {
        if (currentListItem.length > 0) {
            closeNestedBullets();
            result.push('<li>' + currentListItem.join(' ') + '</li>');
            currentListItem = [];
        }
    };
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        
        // Check for numbered list item (1. 2. 3. etc.)
        const numberedMatch = line.match(/^(\d+)\.\s+(.+)$/);
        if (numberedMatch) {
            // Close any previous list item
            closeCurrentListItem();
            
            // Start ordered list if not already in one
            if (!inOrderedList) {
                result.push('<ol>');
                inOrderedList = true;
            }
            
            // Start new list item
            currentListItem.push(numberedMatch[2]);
            continue;
        }
        
        // Check for bullet point (• or - or *)
        const bulletMatch = line.match(/^[•\-\*]\s+(.+)$/);
        if (bulletMatch) {
            if (inOrderedList) {
                // This is a nested bullet inside a numbered list
                inNestedBullets = true;
                nestedBullets.push(bulletMatch[1]);
            } else {
                // Standalone bullet list (not nested)
                if (currentListItem.length > 0) {
                    result.push('<p>' + currentListItem.join(' ') + '</p>');
                    currentListItem = [];
                }
                result.push('<p>• ' + bulletMatch[1] + '</p>');
            }
            continue;
        }
        
        // Empty line
        if (line === '') {
            if (inNestedBullets) {
                closeNestedBullets();
            } else if (currentListItem.length > 0 && !inOrderedList) {
                result.push('<p>' + currentListItem.join(' ') + '</p>');
                currentListItem = [];
            }
            if (i + 1 < lines.length) {
                const nextLine = lines[i + 1].trim();
                const nextIsNumbered = nextLine.match(/^\d+\.\s+/);
                if (!nextIsNumbered && inOrderedList && currentListItem.length === 0) {
                    result.push('</ol>');
                    inOrderedList = false;
                    result.push('<br>');
                }
            }
            continue;
        }
        
        // Regular text line
        if (inNestedBullets) {
            closeNestedBullets();
            currentListItem.push(line);
        } else if (currentListItem.length > 0 || inOrderedList) {
            currentListItem.push(line);
        } else {
            result.push('<p>' + line + '</p>');
        }
    }
    
    closeCurrentListItem();
    if (inOrderedList) {
        result.push('</ol>');
    }
    
    return result.join('');
}

// Enter key support
document.getElementById("enterquestion").addEventListener("keypress", function(event) {
    if (event.key === "Enter" && !isWaitingForResponse) {
        displaytext();
    }
});

// First interaction tracking (only if logged in)
if (username) {
    let firstInteraction = true;
    document.getElementById("enterquestion").addEventListener("focus", function() {
        if (firstInteraction) {
            addBotMessage(`Hello ${username}! I'm here to help you learn about T-Levels. Ask me anything about T-Level courses, subjects, requirements, or how they work!`);
            firstInteraction = false;
        }
    });
}