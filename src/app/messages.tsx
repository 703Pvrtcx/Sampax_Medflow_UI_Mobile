import { router } from "expo-router";
import { useState } from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    useWindowDimensions,
    View,
} from "react-native";

import { DashboardSection } from "@/components/dashboard-section";

type Message = { id: number; text: string; mine: boolean };
type Conversation = {
  id: number;
  name: string;
  preview: string;
  messages: Message[];
};

const initialConversations: Conversation[] = [
  {
    id: 1,
    name: "SAMPAX Medical Bureau",
    preview: "Claim CLM-000251 update",
    messages: [
      {
        id: 1,
        text: "Good afternoon. Claim CLM-000251 has passed validation.",
        mine: false,
      },
      {
        id: 2,
        text: "The claim has been submitted to the medical aid.",
        mine: false,
      },
    ],
  },
  {
    id: 2,
    name: "Thandiwe Mokoena",
    preview: "Appointment confirmation",
    messages: [
      {
        id: 3,
        text: "Your appointment is confirmed for tomorrow at 10:30.",
        mine: false,
      },
    ],
  },
  {
    id: 3,
    name: "Dr. Ndlovu",
    preview: "Referral query",
    messages: [
      { id: 4, text: "Could you send the latest referral notes?", mine: false },
    ],
  },
  {
    id: 4,
    name: "MedFlow Support",
    preview: "Integration support",
    messages: [
      { id: 5, text: "Your practice integration is active.", mine: false },
    ],
  },
];

export default function MessagesScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(1);
  const [draft, setDraft] = useState("");
  const [isComposing, setIsComposing] = useState(false);
  const [recipient, setRecipient] = useState("");
  const [firstMessage, setFirstMessage] = useState("");
  const [error, setError] = useState("");
  const selected = conversations.find(
    (conversation) => conversation.id === selectedId,
  );

  function sendMessage() {
    const text = draft.trim();
    if (!text || !selected) return;
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              preview: text,
              messages: [
                ...conversation.messages,
                { id: Date.now(), text, mine: true },
              ],
            }
          : conversation,
      ),
    );
    setDraft("");
  }

  function startConversation() {
    const name = recipient.trim();
    const text = firstMessage.trim();
    if (!name || !text) {
      setError("Enter a recipient and message.");
      return;
    }
    const id = Date.now();
    setConversations((current) => [
      { id, name, preview: text, messages: [{ id, text, mine: true }] },
      ...current,
    ]);
    setSelectedId(id);
    setRecipient("");
    setFirstMessage("");
    setError("");
    setIsComposing(false);
  }

  return (
    <DashboardSection
      active="Messages"
      title="Messages"
      headerAction={
        <View style={styles.headerActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="View notifications"
            onPress={() => router.navigate("/notifications")}
            style={styles.secondaryButton}
          >
            <Text style={styles.secondaryButtonText}>Notifications</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => setIsComposing(true)}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>+ New message</Text>
          </Pressable>
        </View>
      }
    >
      <View
        style={[
          styles.messagingLayout,
          isMobile && styles.messagingLayoutMobile,
        ]}
      >
        <View
          style={[
            styles.panel,
            styles.conversationPanel,
            isMobile && styles.mobilePanel,
          ]}
        >
          <Text style={styles.panelTitle}>Conversations</Text>
          <ScrollView contentContainerStyle={styles.conversationList}>
            {conversations.map((conversation) => (
              <Pressable
                key={conversation.id}
                accessibilityRole="button"
                accessibilityState={{
                  selected: selectedId === conversation.id,
                }}
                onPress={() => setSelectedId(conversation.id)}
                style={[
                  styles.conversation,
                  selectedId === conversation.id && styles.conversationSelected,
                ]}
              >
                <View
                  style={[
                    styles.avatar,
                    selectedId === conversation.id && styles.avatarSelected,
                  ]}
                />
                <View style={styles.conversationCopy}>
                  <Text numberOfLines={1} style={styles.conversationName}>
                    {conversation.name}
                  </Text>
                  <Text numberOfLines={1} style={styles.conversationPreview}>
                    {conversation.preview}
                  </Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View
          style={[
            styles.panel,
            styles.threadPanel,
            isMobile && styles.mobilePanel,
          ]}
        >
          <Text style={styles.panelTitle}>
            {selected?.name ?? "Conversation"}
          </Text>
          <ScrollView contentContainerStyle={styles.messageList}>
            {selected?.messages.map((message) => (
              <View
                key={message.id}
                style={[
                  styles.messageBubble,
                  message.mine && styles.ownMessage,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    message.mine && styles.ownMessageText,
                  ]}
                >
                  {message.text}
                </Text>
              </View>
            ))}
          </ScrollView>
          <View style={styles.composer}>
            <TextInput
              accessibilityLabel="Write a secure message"
              onChangeText={setDraft}
              onSubmitEditing={sendMessage}
              placeholder="Type a secure message..."
              placeholderTextColor="#8294a8"
              returnKeyType="send"
              style={styles.messageInput}
              value={draft}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Send message"
              onPress={sendMessage}
              style={styles.sendButton}
            >
              <Text style={styles.sendText}>Send</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <Modal
        animationType="fade"
        onRequestClose={() => setIsComposing(false)}
        transparent
        visible={isComposing}
      >
        <View style={styles.backdrop}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>New message</Text>
            <Text style={styles.label}>Recipient</Text>
            <TextInput
              accessibilityLabel="Recipient"
              onChangeText={(value) => {
                setRecipient(value);
                setError("");
              }}
              placeholder="Patient or practice"
              placeholderTextColor="#8294a8"
              style={styles.input}
              value={recipient}
            />
            <Text style={styles.label}>Message</Text>
            <TextInput
              accessibilityLabel="Message"
              multiline
              onChangeText={(value) => {
                setFirstMessage(value);
                setError("");
              }}
              placeholder="Write your message"
              placeholderTextColor="#8294a8"
              style={[styles.input, styles.multilineInput]}
              value={firstMessage}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setIsComposing(false)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={startConversation}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Start conversation</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </DashboardSection>
  );
}

const styles = StyleSheet.create({
  headerActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  secondaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
    backgroundColor: "#ffffff",
  },
  secondaryButtonText: { color: "#0a55b2", fontSize: 10, fontWeight: "700" },
  messagingLayout: {
    flexDirection: "row",
    gap: 22,
    marginTop: 24,
    minHeight: 526,
  },
  messagingLayoutMobile: { flexDirection: "column" },
  panel: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  conversationPanel: { flex: 0.62 },
  threadPanel: { flex: 1, minHeight: 526 },
  mobilePanel: { flex: 0, minHeight: 280 },
  panelTitle: {
    marginBottom: 14,
    color: "#29435f",
    fontSize: 12,
    fontWeight: "800",
  },
  conversationList: { gap: 12 },
  conversation: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 9,
    borderWidth: 1,
    borderColor: "#e0e8ef",
    borderRadius: 7,
    backgroundColor: "#fbfdff",
  },
  conversationSelected: { borderColor: "#bfd3e8", backgroundColor: "#f4f8fc" },
  avatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#e2ebf2",
  },
  avatarSelected: { backgroundColor: "#e7d916" },
  conversationCopy: { flex: 1, gap: 5 },
  conversationName: { color: "#29435f", fontSize: 11, fontWeight: "700" },
  conversationPreview: { color: "#8294a8", fontSize: 9 },
  messageList: { flexGrow: 1, gap: 12, paddingVertical: 4 },
  messageBubble: {
    alignSelf: "flex-start",
    maxWidth: "88%",
    padding: 11,
    borderRadius: 7,
    backgroundColor: "#f3f7fa",
  },
  ownMessage: { alignSelf: "flex-end", backgroundColor: "#e8f2ff" },
  messageText: { color: "#29435f", fontSize: 10, lineHeight: 17 },
  ownMessageText: { color: "#193553" },
  composer: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    marginTop: 14,
  },
  messageInput: {
    flex: 1,
    minHeight: 40,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 10,
  },
  sendButton: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 13,
    borderRadius: 6,
    backgroundColor: "#0a55b2",
  },
  sendText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  primaryButton: {
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 7,
    backgroundColor: "#0a55b2",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 10, fontWeight: "700" },
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    backgroundColor: "rgba(17, 37, 58, 0.42)",
  },
  modal: {
    width: "100%",
    maxWidth: 460,
    padding: 22,
    borderRadius: 9,
    backgroundColor: "#ffffff",
  },
  modalTitle: {
    marginBottom: 18,
    color: "#193553",
    fontSize: 18,
    fontWeight: "800",
  },
  label: { marginBottom: 6, color: "#29435f", fontSize: 10, fontWeight: "700" },
  input: {
    minHeight: 40,
    paddingHorizontal: 10,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 6,
    color: "#29435f",
    fontSize: 11,
  },
  multilineInput: { minHeight: 96, paddingTop: 10, textAlignVertical: "top" },
  error: { marginBottom: 8, color: "#a43d35", fontSize: 10 },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 8,
  },
  cancelButton: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#dce5ee",
    borderRadius: 7,
  },
  cancelText: { color: "#526a83", fontSize: 10, fontWeight: "700" },
});
