# WhatsApp-like Chat Application Specification

## 1. Project Overview

**Project Name:** ChatFlow
**Type:** Real-time messaging web application
**Core Functionality:** A responsive chat application replicating core WhatsApp functionality with chat list, individual conversations, and message sending.
**Target Users:** Users seeking a modern messaging experience in browser

---

## 2. UI/UX Specification

### Layout Structure

**Two-Panel Layout:**
- **Left Panel (Chat List):** 380px fixed width on desktop, full width on mobile with chat view toggle
- **Right Panel (Chat View):** Flexible width, fills remaining space
- **Mobile Breakpoint:** 768px (below: single panel view with navigation)

**Responsive Behavior:**
- Desktop (≥768px): Side-by-side panels
- Mobile (<768px): Stack panels, show one at a time with back navigation

### Visual Design

#### Color Palette
- **Background Primary:** `#111B21` (dark charcoal - main background)
- **Background Secondary:** `#202C33` (chat list background, message bubbles sent)
- **Background Tertiary:** `#0D1117` (input area background)
- **Accent Green:** `#00A884` (primary actions, sent message bubbles)
- **Accent Green Light:** `#00A884` with 10% opacity (hover states)
- **Text Primary:** `#FFFFFF` (main text)
- **Text Secondary:** `#8696A1` (timestamps, secondary info)
- **Text Muted:** `#667781` (placeholders)
- **Received Bubble:** `#202C33` (incoming messages)
- **Online Indicator:** `#53B9F5` (online status dot)
- **Divider:** `#2F3C43` (chat list separators)

#### Typography
- **Font Family:** `'Outfit', sans-serif` (Google Fonts)
- **Heading Large:** 24px, weight 600
- **Heading Medium:** 18px, weight 600
- **Body:** 15px, weight 400
- **Caption:** 13px, weight 400
- **Timestamp:** 12px, weight 400

#### Spacing System
- **Base Unit:** 8px
- **Panel Padding:** 0px (full bleed)
- **Chat Item Padding:** 16px horizontal, 12px vertical
- **Message Padding:** 12px horizontal, 10px vertical
- **Message Gap:** 4px between message groups
- **Component Gap:** 16px between major sections

#### Visual Effects
- **Border Radius (bubbles):** 0px (WhatsApp style - square bubbles)
- **Border Radius (buttons):** 50%
- **Avatar Size:** 48px (chat list), 40px (chat header)
- **Box Shadow:** none (flat design)
- **Transitions:** 200ms ease-out for all hovers
- **Scrollbar:** Custom thin scrollbar matching theme

### Components

#### 1. Chat List Panel
- **Header:** "Chats" title with search icon and menu button
- **Search Bar:** Collapsible, appears on icon click
- **Chat Items:** Avatar, name, last message preview, timestamp, unread badge
- **States:**
  - Default: normal display
  - Hover: `#2F3C43` background
  - Selected/Active: `#2A3B42` background with left accent border

#### 2. Chat Item
- **Avatar:** 48px circle with initials fallback
- **Name:** Bold, white, truncate with ellipsis
- **Last Message:** Gray text, single line, truncate
- **Timestamp:** Right-aligned, smaller gray text
- **Unread Badge:** Green circle with count number
- **Online Indicator:** Small blue dot on avatar

#### 3. Chat View Panel
- **Header (Desktop):** Avatar, contact name, status (online/typing), call/video icons
- **Header (Mobile):** Back arrow, avatar, name
- **Message Area:** Scrollable, messages with timestamps
- **Message Input:** Text field with emoji, attachment, microphone buttons

#### 4. Message Bubbles
- **Sent Messages:**
  - Background: `#00A884`
  - Text: white
  - Aligned: right
  - Timestamp: bottom-right, small text
  - Read indicator: double checkmark

- **Received Messages:**
  - Background: `#202C33`
  - Text: white
  - Aligned: left
  - Timestamp: bottom-right, small text

#### 5. Message Input Area
- **Container:** Dark background `#0D1117`, full width
- **Input Field:** Rounded pill shape, placeholder "Type a message..."
- **Buttons:** Emoji, Attachment, Microphone (send when has content)
- **Send Button:** Green circle with arrow icon

#### 6. Empty State
- **Icon:** Large chat bubble icon
- **Text:** "Select a chat to start messaging"

---

## 3. Functionality Specification

### Core Features

1. **Chat List Display**
   - Show list of conversations sorted by last message time
   - Display contact avatar, name, last message preview, timestamp
   - Unread message count badge
   - Online status indicator

2. **Conversation View**
   - Show all messages with selected contact
   - Messages grouped by date
   - Auto-scroll to bottom on new message
   - Show message timestamps

3. **Message Sending**
   - Text input with send button
   - Press Enter to send
   - Shift+Enter for new line
   - Clear input after sending
   - Messages appear immediately (optimistic UI)

4. **Responsive Layout**
   - Desktop: Side-by-side view
   - Mobile: Switch between list and chat with navigation

5. **Search (Visual Only)**
   - Search icon in header
   - Expands search bar on click

### User Interactions

- Click chat item → opens conversation
- Type message → enables send button
- Click send / press Enter → sends message
- Click back button (mobile) → returns to chat list

### Data Handling

- **Sample Data:** Pre-populated with 5-6 mock conversations
- **State Management:** React useState for messages and selection
- **Persistence:** None (session only)

### Edge Cases

- Empty message: Prevent send
- Very long messages: Wrap text
- No chats selected: Show empty state
- Mobile view: Proper navigation

---

## 4. Sample Data

### Contacts
```javascript
const contacts = [
  { id: 1, name: "Sarah Chen", avatar: null, online: true, lastMessage: "Sounds good! See you tomorrow", time: "2:34 PM", unread: 2 },
  { id: 2, name: "Mike Johnson", avatar: null, online: false, lastMessage: "Did you see the game last night?", time: "1:15 PM", unread: 0 },
  { id: 3, name: "Tech Team", avatar: null, online: true, lastMessage: "Meeting at 3pm", time: "11:42 AM", unread: 5 },
  { id: 4, name: "Emma Wilson", avatar: null, online: false, lastMessage: "Thanks for the help!", time: "Yesterday", unread: 0 },
  { id: 5, name: "David Park", avatar: null, online: true, lastMessage: "Let me know when you're free", time: "Yesterday", unread: 0 },
]
```

### Messages (per contact)
- Mix of sent and received
- Various message lengths
- Timestamps shown appropriately

---

## 5. Acceptance Criteria

- [ ] Chat list displays all contacts with proper styling
- [ ] Clicking a chat opens the conversation view
- [ ] Messages display in correct sent/received format
- [ ] Can type and send new messages
- [ ] Sent messages appear immediately in chat
- [ ] Responsive: works on mobile and desktop
- [ ] Dark theme with WhatsApp colors applied
- [ ] Online indicators show correctly
- [ ] Unread badges display on chats
- [ ] Smooth transitions and interactions
- [ ] No TypeScript or lint errors