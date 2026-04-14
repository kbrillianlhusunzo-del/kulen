import { ChatData, Channel, Community, Group } from './types';

export const chatData: ChatData = {
  contacts: [
    { id: 1, name: "Sarah Chen", avatar: null, online: true, lastMessage: "Sounds good! See you tomorrow", lastMessageTime: "2:34 PM", unread: 2 },
    { id: 2, name: "Mike Johnson", avatar: null, online: false, lastMessage: "Did you see the game last night?", lastMessageTime: "1:15 PM", unread: 0 },
    { id: 3, name: "Tech Team", avatar: null, online: true, lastMessage: "Meeting at 3pm", lastMessageTime: "11:42 AM", unread: 5 },
    { id: 4, name: "Emma Wilson", avatar: null, online: false, lastMessage: "Thanks for the help!", lastMessageTime: "Yesterday", unread: 0 },
    { id: 5, name: "David Park", avatar: null, online: true, lastMessage: "Let me know when you're free", lastMessageTime: "Yesterday", unread: 0 },
  ],
  messages: {
    1: [
      { id: 1, contactId: 1, text: "Hey! Are we still on for tomorrow?", sent: false, timestamp: "2:30 PM", read: true },
      { id: 2, contactId: 1, text: "Yes! Can't wait to meet up", sent: true, timestamp: "2:31 PM", read: true },
      { id: 3, contactId: 1, text: "Great! Should I bring anything?", sent: false, timestamp: "2:32 PM", read: true },
      { id: 4, contactId: 1, text: "Just yourself! We'll have everything ready", sent: true, timestamp: "2:33 PM", read: true },
      { id: 5, contactId: 1, text: "Sounds good! See you tomorrow", sent: false, timestamp: "2:34 PM", read: false },
    ],
    2: [
      { id: 1, contactId: 2, text: "The game was insane!", sent: false, timestamp: "1:10 PM", read: true },
      { id: 2, contactId: 2, text: "I know right! That last quarter was crazy", sent: true, timestamp: "1:12 PM", read: true },
      { id: 3, contactId: 2, text: "Did you see the game last night?", sent: false, timestamp: "1:15 PM", read: true },
    ],
    3: [
      { id: 1, contactId: 3, text: "Team, please review the PR before the meeting", sent: false, timestamp: "11:30 AM", read: true },
      { id: 2, contactId: 3, text: "On it! I'll check it now", sent: true, timestamp: "11:35 AM", read: true },
      { id: 3, contactId: 3, text: "Looks good from my side", sent: true, timestamp: "11:38 AM", read: true },
      { id: 4, contactId: 3, text: "Same here, approved", sent: true, timestamp: "11:40 AM", read: true },
      { id: 5, contactId: 3, text: "Meeting at 3pm", sent: false, timestamp: "11:42 AM", read: false },
    ],
    4: [
      { id: 1, contactId: 4, text: "Hi! I need some help with the project", sent: false, timestamp: "Yesterday", read: true },
      { id: 2, contactId: 4, text: "Of course! What do you need help with?", sent: true, timestamp: "Yesterday", read: true },
      { id: 3, contactId: 4, text: "I was stuck on the API integration part", sent: false, timestamp: "Yesterday", read: true },
      { id: 4, contactId: 4, text: "Let me share my screen and walk you through it", sent: true, timestamp: "Yesterday", read: true },
      { id: 5, contactId: 4, text: "Thanks for the help!", sent: false, timestamp: "Yesterday", read: true },
    ],
    5: [
      { id: 1, contactId: 5, text: "Hey are you free this weekend?", sent: false, timestamp: "Yesterday", read: true },
      { id: 2, contactId: 5, text: "Mostly, why?", sent: true, timestamp: "Yesterday", read: true },
      { id: 3, contactId: 5, text: "Let me know when you're free", sent: false, timestamp: "Yesterday", read: true },
    ],
  },
};

export const channels: Channel[] = [
  { id: 1, name: "Tech News", description: "Latest technology news and updates", subscribers: 12500, lastBroadcast: "2 hours ago" },
  { id: 2, name: "Daily Tips", description: "Productivity tips every day", subscribers: 8900, lastBroadcast: "5 hours ago" },
  { id: 3, name: "Design Weekly", description: "Design inspiration and resources", subscribers: 5600, lastBroadcast: "Yesterday" },
  { id: 4, name: "Code Corner", description: "Programming tutorials", subscribers: 15200, lastBroadcast: "Yesterday" },
  { id: 5, name: "Startup Insights", description: "Business and startup news", subscribers: 3200, lastBroadcast: "2 days ago" },
];

export const communities: Community[] = [
  { id: 1, name: "Frontend Developers", members: 4500, groups: 12, description: "Web development community" },
  { id: 2, name: "Open Source", members: 2800, groups: 8, description: "Open source projects" },
  { id: 3, name: "Startup Founders", members: 1500, groups: 5, description: "Entrepreneurs and founders" },
  { id: 4, name: "Data Science", members: 3200, groups: 10, description: "ML and data analytics" },
  { id: 5, name: "Mobile App Dev", members: 2100, groups: 6, description: "iOS and Android development" },
];

export const groups: Group[] = [
  { id: 1, name: "Family Group", participants: 8, lastActivity: "Now", admin: "You" },
  { id: 2, name: "College Friends", participants: 15, lastActivity: "2 hours ago", admin: "Alex" },
  { id: 3, name: "Project Alpha", participants: 6, lastActivity: "Yesterday", admin: "Sarah" },
  { id: 4, name: "Weekend Plans", participants: 12, lastActivity: "Yesterday", admin: "Mike" },
  { id: 5, name: "Book Club", participants: 10, lastActivity: "3 days ago", admin: "Emma" },
  { id: 6, name: "Gym Buddies", participants: 4, lastActivity: "1 week ago", admin: "You" },
];