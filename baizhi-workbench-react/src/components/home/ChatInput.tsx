import {
  ArrowUpOutlined,
  CloseOutlined,
  GlobalOutlined,
  PaperClipOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { Button, Tooltip } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { InputMcpTag, InputSkillTag } from '../../types/attachment';
import InputAttachmentPicker from './InputAttachmentPicker';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  skillTag?: InputSkillTag | null;
  mcpTag?: InputMcpTag | null;
  onSelectSkill?: (tag: InputSkillTag) => void;
  onSelectMcp?: (tag: InputMcpTag) => void;
  onRemoveSkillTag?: () => void;
  onRemoveMcpTag?: () => void;
  onOpenMcpConnect?: () => void;
  autoFocus?: boolean;
}

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  skillTag,
  mcpTag,
  onSelectSkill,
  onSelectMcp,
  onRemoveSkillTag,
  onRemoveMcpTag,
  onOpenMcpConnect,
  autoFocus,
}: ChatInputProps) {
  const [mode, setMode] = useState<'normal' | 'deep'>('normal');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (autoFocus) {
      textareaRef.current?.focus();
    }
  }, [autoFocus, skillTag, mcpTag]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit?.();
    }
  };

  const hasTags = skillTag || mcpTag;

  return (
    <div className="relative w-full" data-v-ed7d1046>
      <div className="chat-input-box">
        <div className="chat-input-body">
          <div className="chat-input-composer">
            {skillTag && (
              <span className="input-tag-chip input-tag-skill">
                <ThunderboltOutlined className="input-tag-icon" />
                <span>{skillTag.nameZh}</span>
                <CloseOutlined className="input-tag-close" onClick={() => onRemoveSkillTag?.()} />
              </span>
            )}
            {mcpTag && (
              <span className="input-tag-chip input-tag-mcp">
                <span className="input-tag-mcp-dot">M</span>
                <span>{mcpTag.name}</span>
                <CloseOutlined className="input-tag-close" onClick={() => onRemoveMcpTag?.()} />
              </span>
            )}
            <textarea
              ref={textareaRef}
              className={`chat-textarea ${hasTags ? 'chat-textarea-inline' : ''}`}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="描述你的任务，Enter 发送，Shift + Enter 换行"
              rows={3}
              autoFocus={autoFocus}
              data-track-id="Home_Input"
            />
          </div>
        </div>
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#F0F0F0]/80">
          <div className="flex items-center gap-2 flex-wrap">
            <Tooltip title="上传文件">
              <Button
                type="text"
                icon={<PaperClipOutlined />}
                className="text-[#8C8C8C] hover:text-[#165DFF]"
              />
            </Tooltip>
            <Tooltip title="联网搜索">
              <Button
                type="text"
                icon={<GlobalOutlined />}
                className="text-[#8C8C8C] hover:text-[#165DFF]"
              />
            </Tooltip>
            {onSelectSkill && onSelectMcp && (
              <InputAttachmentPicker
                skillTag={skillTag ?? null}
                mcpTag={mcpTag ?? null}
                onSelectSkill={onSelectSkill}
                onSelectMcp={onSelectMcp}
                onOpenMcpConnect={onOpenMcpConnect}
              />
            )}
            <div className="flex items-center gap-1 ml-1">
              <Button
                size="small"
                type={mode === 'normal' ? 'primary' : 'text'}
                className={`text-xs h-7 rounded-lg ${
                  mode === 'normal'
                    ? 'bg-[#165DFF] border-[#165DFF] shadow-sm'
                    : 'text-[#8C8C8C]'
                }`}
                onClick={() => setMode('normal')}
              >
                标准
              </Button>
              <Button
                size="small"
                type={mode === 'deep' ? 'primary' : 'text'}
                icon={<ThunderboltOutlined />}
                className={`text-xs h-7 rounded-lg ${
                  mode === 'deep' ? 'bg-[#165DFF] border-[#165DFF] shadow-sm' : 'text-[#8C8C8C]'
                }`}
                onClick={() => setMode('deep')}
              >
                深度研究
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="primary"
              shape="circle"
              icon={<ArrowUpOutlined />}
              disabled={!value.trim()}
              onClick={onSubmit}
              className="bg-gradient-to-br from-[#165DFF] to-[#4F1EFF] border-none w-9 h-9 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow"
              data-track-id="Home_Sent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
