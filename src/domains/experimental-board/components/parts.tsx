import { EXP_ICONS } from '../constants/catalog';

export function ExpIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: EXP_ICONS[name] ?? EXP_ICONS.plus! }} />;
}

export function SourceChips({ inputs, plugins }: { inputs: { id: string; title: string }[]; plugins: { id: string; title: string }[] }) {
  return (
    <>
      {inputs.map((source) => <span key={source.id} className="exp-source-chip">{source.title}</span>)}
      {plugins.map((plugin) => <span key={plugin.id} className="exp-source-chip">⚡ {plugin.title}</span>)}
    </>
  );
}

export function ChatLog({ messages, style }: { messages: { sender: string; text: string }[]; style?: React.CSSProperties }) {
  return (
    <div className="exp-jarvis-log" style={style}>
      {messages.map((message, index) => (
        <div key={index} className={`exp-jarvis-msg ${message.sender === 'You' ? 'exp-jarvis-msg--user' : ''}`}><small>{message.sender}</small>{message.text}</div>
      ))}
    </div>
  );
}
