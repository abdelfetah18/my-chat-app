import { type ChangeEvent, type FormEvent, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import useChat from '../hooks/useChat';
import UserSessionContext from '../contexts/UserSessionContext';
import { Icon } from '@iconify/react';
import { useParams } from "react-router";
import { Link } from "react-router";
import ToastContext from "../contexts/ToastContext";

export default function ChatBox() {
  const params = useParams();
  const userSession = useContext(UserSessionContext);
  const toastManager = useContext(ToastContext);
  const { chat, uploadChatImage, sendMessage, loadMore } = useChat(params.chat_id as string);
  const [messageContent, setMessageContent] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [isSending, setIsSending] = useState(false);
  const messagesBox = useRef<HTMLDivElement>(null);
  const isLoadingMore = useRef(false);
  const scrollAnchor = useRef<{ height: number; top: number } | null>(null);
  const isAtBottom = useRef(true);
  const uploadImageInput = useRef<HTMLInputElement>(null);
  const isValidChat = Boolean(chat._id);
  const imagePreviews = useMemo(() => images.map(image => URL.createObjectURL(image)), [images]);

  useEffect(() => () => imagePreviews.forEach(URL.revokeObjectURL), [imagePreviews]);

  useLayoutEffect(() => {
    const box = messagesBox.current;
    if (!box) return;

    if (scrollAnchor.current) {
      const { height, top } = scrollAnchor.current;
      box.scrollTop = top + box.scrollHeight - height;
      scrollAnchor.current = null;
      return;
    }

    if (isAtBottom.current) box.scrollTop = box.scrollHeight;
  }, [chat.messages]);

  function handleMessagesScroll(): void {
    const box = messagesBox.current;
    if (!box) return;

    isAtBottom.current = box.scrollHeight - box.scrollTop - box.clientHeight < 48;

    if (box.scrollTop > 24 || isLoadingMore.current || chat.messages?.length === 0) return;

    isLoadingMore.current = true;
    scrollAnchor.current = { height: box.scrollHeight, top: box.scrollTop };
    void loadMore()
      .catch(() => {
        scrollAnchor.current = null;
        toastManager.alertError('Previous messages could not be loaded. Please try again.');
      })
      .finally(() => {
        isLoadingMore.current = false;
      });
  }

  async function sendMsg(event?: FormEvent): Promise<void> {
    event?.preventDefault();
    const content = messageContent.trim();
    if (!isValidChat || isSending || (!content && images.length === 0)) return;

    setIsSending(true);
    try {
      for (const image of images) {
        const asset = await uploadChatImage(image, (_) => { });
        await sendMessage({
          chat_id: chat._id,
          user_id: userSession.user._id,
          message_content: "",
          message_image: asset,
          message_type: "image",
        });
      }
      if (content) {
        await sendMessage({
          chat_id: chat._id,
          user_id: userSession.user._id,
          message_content: content,
          message_type: 'text',
        });
      }
      setImages([]);
      setMessageContent('');
      if (uploadImageInput.current) uploadImageInput.current.value = '';
    } catch {
      toastManager.alertError('Message could not be sent. Please try again.');
    } finally {
      setIsSending(false);
    }
  }

  function uploadImages(event: ChangeEvent<HTMLInputElement>): void {
    const selected = Array.from(event.target.files || []).filter(file => file.type.startsWith('image/'));
    if (selected.length) setImages(current => [...current, ...selected]);
    event.target.value = '';
  }

  const targetImage = chat.target?.profile_image?.url || '/profile.png';
  const targetName = chat.target?.username || chat.target?.name || 'Conversation';

  return (
    <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
      <header className="flex shrink-0 items-center gap-3 border-b border-slate-100 px-4 py-3 sm:px-6">
        {chat.target?._id && chat.target.username ? <Link to={`/user/${chat.target._id}`} aria-label={`View ${targetName}'s profile`} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-violet-300">
          <img alt="" src={targetImage} className="h-11 w-11 rounded-full object-cover ring-2 ring-violet-50" />
          <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-slate-900">{targetName}</div><div className="truncate text-xs text-slate-500">{chat.bio || 'Your conversation'}</div></div>
        </Link> : <><img alt="" src={targetImage} className="h-11 w-11 rounded-full object-cover ring-2 ring-violet-50" /><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-slate-900">{targetName}</div><div className="truncate text-xs text-slate-500">{chat.bio || 'Your conversation'}</div></div></>}
      </header>

      <section ref={messagesBox} onScroll={handleMessagesScroll} aria-label="Messages" className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-slate-50/70 px-4 py-5 sm:px-8">
        {chat.messages?.length ? chat.messages.map((message, index) => <Message key={message._id || index} msg={message} otherUser={chat.target?.username ? chat.target : undefined} />) : (
          <div className="m-auto flex max-w-sm flex-col items-center px-6 py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-violet-500 shadow-sm"><Icon icon="lucide:messages-square" /></div>
            <div className="mt-4 text-sm font-semibold text-slate-800">Start the conversation</div>
            <div className="mt-1 text-sm text-slate-500">Send a message or share an image to get things going.</div>
          </div>
        )}
      </section>

      <footer className="shrink-0 border-t border-slate-100 bg-white p-3 sm:p-4">
        {images.length > 0 && <div className="mb-3 flex gap-3 overflow-x-auto rounded-2xl bg-slate-50 p-3">
          {images.map((image, index) => <div key={`${image.name}-${index}`} className="relative h-20 w-20 shrink-0">
            <img alt={`Selected attachment ${index + 1}`} src={imagePreviews[index]} className="h-full w-full rounded-xl object-cover" />
            <button type="button" onClick={() => setImages(current => current.filter((_, i) => i !== index))} aria-label={`Remove image ${index + 1}`} className="absolute -right-2 -top-2 rounded-full bg-slate-900/80 p-1 text-white hover:bg-slate-900"><Icon icon="lucide:x" className="text-xs" /></button>
          </div>)}
          <div className="flex shrink-0 flex-col justify-center pr-2 text-xs text-slate-500">{images.length} {images.length === 1 ? 'image' : 'images'} attached</div>
        </div>}

        <form onSubmit={event => void sendMsg(event)} className="flex items-end gap-2">
          <input onChange={uploadImages} ref={uploadImageInput} type="file" accept="image/*" multiple hidden />
          <button type="button" disabled={!isValidChat || isSending} onClick={() => uploadImageInput.current?.click()} aria-label="Attach images" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-violet-600 disabled:opacity-40">
            <Icon icon="lucide:paperclip" className="text-xl" />
          </button>
          <label className="flex min-h-11 min-w-0 flex-1 items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-violet-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-50">
            <input disabled={!isValidChat || isSending} value={messageContent} onChange={event => setMessageContent(event.target.value)} placeholder="Write a message…" className="h-11 min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 disabled:opacity-60" />
          </label>
          <button type="submit" disabled={!isValidChat || isSending || (!messageContent.trim() && images.length === 0)} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none">
            <Icon icon={isSending ? 'lucide:loader-circle' : 'lucide:arrow-up'} className={`text-lg ${isSending ? 'animate-spin' : ''}`} />
          </button>
        </form>
        <div className="mt-2 hidden px-1 text-[11px] text-slate-400 sm:block">Enter to send · Attach images with the paperclip</div>
      </footer>
    </main>
  );
}

interface MessageProps { msg: ChatMessage; otherUser?: { username?: string; profile_image?: Asset; }; }

function Message({ msg, otherUser }: MessageProps) {
  const userSession = useContext<UserSession>(UserSessionContext);
  const sender = msg.user as User;
  const senderId = msg.user._id;
  const isOwn = senderId === userSession.user._id;
  const senderName = sender.username || (!isOwn ? otherUser?.username : undefined) || 'User';
  const senderImage = sender.profile_image?.url || (!isOwn ? otherUser?.profile_image?.url : undefined) || '/profile.png';
  const createdAt = msg._createdAt ? new Date(msg._createdAt) : new Date();
  const time = createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`flex w-full ${isOwn ? 'justify-end' : 'justify-start'}`}>
      {!isOwn && <img alt={`${senderName}'s profile`} src={senderImage} className="mr-2 mt-1 h-8 w-8 shrink-0 rounded-full object-cover" />}
      <div className={`flex max-w-[82%] flex-col ${isOwn ? 'items-end' : 'items-start'}`}>
        {!isOwn && <div className="mb-1 px-1 text-xs font-medium text-slate-500">{senderName}</div>}
        {msg.message_type === 'image' && msg.message_image?.url ? <img alt={`Image sent by ${isOwn ? 'you' : senderName}`} src={msg.message_image.url} className="max-h-80 max-w-full rounded-2xl border border-slate-200 bg-white object-contain shadow-sm" /> : (
          <div className={`whitespace-pre-wrap wrap-break-word rounded-2xl px-4 py-2.5 text-sm leading-6 ${isOwn ? 'rounded-br-md bg-violet-600 text-white' : 'rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-sm'}`}>
            {msg.message_content}
          </div>
        )}
        <time className="mt-1 px-1 text-[11px] text-slate-400" dateTime={createdAt.toISOString()} title={createdAt.toLocaleString()}>{time}</time>
      </div>
    </div>
  );
}
