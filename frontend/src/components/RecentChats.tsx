import { useEffect, useRef, useState } from 'react';
import useChats from '../hooks/useChats';
import ChatCard from './ChatCard';
import { Icon } from '@iconify/react';

export default function RecentChats() {
  const { chats, search } = useChats();
  const [query, setQuery] = useState("");
  const skipInitialSearch = useRef(true);

  useEffect(() => {
    if (skipInitialSearch.current) {
      skipInitialSearch.current = false;
      return;
    }
    const timer = window.setTimeout(() => { void search(query); }, query.trim() ? 250 : 0);
    return () => window.clearTimeout(timer);
  }, [query, search]);

  return (
    <aside className="flex h-40 w-full shrink-0 flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-sm lg:h-full lg:w-64 lg:p-4">
      <div className="mb-3 flex shrink-0 items-center justify-between px-1">
        <div>
          <h1 className="text-sm font-semibold text-slate-900">Messages</h1>
          <p className="text-xs text-slate-400">Your recent conversations</p>
        </div>
        <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700">{chats.length}</span>
      </div>
      <label className="mb-2 flex shrink-0 items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-slate-400">
        <Icon icon="lucide:search" />
        <input aria-label="Search conversations" className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search conversations" />
        {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="text-slate-400 hover:text-slate-700"><Icon icon="lucide:x" /></button>}
      </label>
      <div className="-mr-3 flex min-h-0 flex-1 flex-row gap-2 overflow-x-auto overflow-y-hidden pr-3 lg:-mr-4 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:pr-4">
        {chats.map(chat => <ChatCard key={chat._id} chat={chat} />)}
        {chats.length === 0 && <div className="flex min-w-48 flex-col justify-center px-3 text-xs text-slate-400 lg:min-w-0">
          <span className="font-medium text-slate-600">{query ? 'No conversations found' : 'No conversations yet'}</span>
          <span className="mt-1">{query ? 'Try a different name.' : 'Start a chat with a friend to see it here.'}</span>
        </div>}
      </div>
    </aside>
  );
}
