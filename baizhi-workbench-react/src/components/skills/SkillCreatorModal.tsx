import { ThunderboltOutlined } from '@ant-design/icons';
import { Button, Input, Modal, message } from 'antd';
import { useEffect, useState } from 'react';

interface SkillCreatorModalProps {
  open: boolean;
  onClose: () => void;
  onGenerate: (prompt: string) => void;
}

export function slugifySkillName(text: string): string {
  return (
    text
      .trim()
      .toLowerCase()
      .replace(/[\s_]+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .slice(0, 48) || `skill-${Date.now()}`
  );
}

export default function SkillCreatorModal({ open, onClose, onGenerate }: SkillCreatorModalProps) {
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!open) return;
    setPrompt('');
    setGenerating(false);
  }, [open]);

  const handleGenerate = () => {
    const text = prompt.trim();
    if (!text) {
      message.warning('请用一句话描述你想创建的 Skill');
      return;
    }
    setGenerating(true);
    window.setTimeout(() => {
      onGenerate(text);
      setGenerating(false);
      onClose();
    }, 600);
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={560}
      centered
      className="skill-creator-modal"
      destroyOnClose
      title={null}
    >
      <div className="skill-creator-shell">
        <div className="skill-creator-head">
          <div className="skill-creator-head-icon">
            <ThunderboltOutlined />
          </div>
          <div>
            <h2 className="skill-creator-title">Skill Creator · 一句话生成</h2>
            <p className="skill-creator-subtitle">用自然语言描述能力场景，AI 将自动生成完整 Skill 配置</p>
          </div>
        </div>

        <div className="skill-creator-field">
          <Input.TextArea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="例如：帮我根据销售会议录音，自动生成客户跟进建议与待办清单"
            rows={4}
            maxLength={200}
            showCount
          />
        </div>

        <div className="skill-creator-footer">
          <Button onClick={onClose}>取消</Button>
          <Button
            type="primary"
            className="!h-9 !rounded-lg !px-6"
            loading={generating}
            onClick={handleGenerate}
          >
            生成 Skill
          </Button>
        </div>
      </div>
    </Modal>
  );
}
