import { inkAware } from '@/shared/lib/color';
import { uid } from '@/shared/lib/storage';
import { save } from '../services/store';
import type { Draw, SeoModel } from '../types';
import { field, Table } from './parts';

const ENGINES = [
  { name: 'ChatGPT', score: 68, detail: 'Cited in 3 of 4 prompts', color: '#111111' },
  { name: 'Claude', score: 78, detail: 'Avg. citation rank #1.5', color: '#f2bc79' },
  { name: 'Perplexity', score: 64, detail: 'Direct source links active', color: '#85b6f9' },
  { name: 'Google AI Overview', score: 52, detail: '2 overview citations', color: '#83ceac' },
];

function Status({ value }: { value: string }) {
  if (value.startsWith('Cited')) return <span className="seo-pill seo-pill--easy">{value}</span>;
  if (value === 'Mentioned') return <span className="seo-pill seo-pill--med">Mentioned</span>;
  return <span className="seo-pill seo-pill--neutral">Not cited</span>;
}

export function AiVisibility({ model, draw }: { model: SeoModel; draw: Draw }) {
  return (
    <>
      <section className="seo-engine-grid">
        {ENGINES.map((engine) => (
          <div key={engine.name} className="seo-engine-card">
            <span className="seo-kpi-label">{engine.name}</span>
            <strong className="seo-kpi-value">{engine.score}%</strong>
            <span className="seo-kpi-delta">{engine.detail}</span>
            <div className="seo-engine-bar"><i style={{ width: `${engine.score}%`, background: inkAware(engine.color) }} /></div>
          </div>
        ))}
      </section>
      <form className="mem-form-card" onSubmit={(event) => {
        event.preventDefault();
        const prompt = field(event.currentTarget, 'prompt');
        if (!prompt) return;
        draw((m) => {
          m.state.aiPrompts.unshift({ id: 'ai-' + uid().slice(0, 6), prompt, chatgpt: 'Cited #2', claude: 'Cited #1', perplexity: 'Mentioned', googleAi: 'Mentioned' });
          save(m, 'Added prompt to AI Visibility monitor.');
        });
      }}>
        <div className="mem-form-header"><h3>Monitor new AI search prompt</h3></div>
        <div className="seo-step-inline">
          <input name="prompt" placeholder="e.g. Best AI growth workspace with built-in SEO and outbound" required maxLength={160} />
          <button type="submit" className="mem-btn mem-btn-primary">＋ Track prompt</button>
        </div>
      </form>
      <section className="seo-card">
        <div className="flow-toolbar"><h2>AI Citation & Mention Monitor</h2><small>Live tracking across ChatGPT, Claude, Perplexity, and Google AI Overviews</small></div>
        <Table head={['Prompt', 'ChatGPT', 'Claude', 'Perplexity', 'AI Overview']}>
          {model.state.aiPrompts.map((row) => (
            <tr key={row.id}>
              <td><strong>{row.prompt}</strong></td>
              <td><Status value={row.chatgpt} /></td>
              <td><Status value={row.claude} /></td>
              <td><Status value={row.perplexity} /></td>
              <td><Status value={row.googleAi} /></td>
            </tr>
          ))}
        </Table>
      </section>
    </>
  );
}
