import { Empty } from 'antd';
import { ReadOutlined } from '@ant-design/icons';

export default function KnowledgePage() {
  return (
    <div className="h-full overflow-y-auto bg-[#F7F7FA] flex items-center justify-center p-8">
      <div className="ai-empty-state max-w-md w-full text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#165DFF]/10 to-[#4F1EFF]/10">
          <ReadOutlined className="text-2xl text-[#165DFF]" />
        </div>
        <Empty description="知识库功能开发中，敬请期待" />
      </div>
    </div>
  );
}
