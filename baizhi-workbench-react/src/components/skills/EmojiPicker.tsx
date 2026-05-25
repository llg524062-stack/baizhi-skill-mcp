import { Popover } from 'antd';

const EMOJI_GROUPS: { label: string; emojis: string[] }[] = [
  {
    label: '办公',
    emojis: ['📋', '📝', '📅', '📊', '📈', '📉', '📌', '📎', '✉️', '🗂️'],
  },
  {
    label: '技术',
    emojis: ['💻', '🔍', '🗄️', '⚙️', '🔧', '🛠️', '🧩', '🔌', '🤖', '🧠'],
  },
  {
    label: '商业',
    emojis: ['💰', '📡', '🎯', '🚀', '💡', '⚖️', '📚', '🌐', '✨', '🔥'],
  },
  {
    label: '常用',
    emojis: ['📄', '📁', '📂', '🎨', '🎬', '🎵', '🏆', '⭐', '❤️', '✅'],
  },
];

interface EmojiPickerProps {
  value: string;
  onChange: (emoji: string) => void;
  children: React.ReactNode;
}

export default function EmojiPicker({ value, onChange, children }: EmojiPickerProps) {
  const content = (
    <div className="emoji-picker-panel">
      {EMOJI_GROUPS.map((group) => (
        <div key={group.label} className="emoji-picker-group">
          <div className="emoji-picker-group-label">{group.label}</div>
          <div className="emoji-picker-grid">
            {group.emojis.map((emoji) => (
              <button
                key={emoji}
                type="button"
                className={`emoji-picker-item ${value === emoji ? 'emoji-picker-item-active' : ''}`}
                onClick={() => onChange(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <Popover
      content={content}
      trigger="click"
      placement="bottomLeft"
      overlayClassName="emoji-picker-popover"
    >
      {children}
    </Popover>
  );
}
