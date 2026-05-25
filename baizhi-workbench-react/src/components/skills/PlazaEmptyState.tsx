import { SearchOutlined } from '@ant-design/icons';

export default function PlazaEmptyState() {
  return (
    <div className="plaza-empty-state">
      <div className="plaza-empty-icon" aria-hidden>
        <SearchOutlined />
      </div>
      <p className="plaza-empty-title">没有找到匹配的内容</p>
      <p className="plaza-empty-hint">试试调整筛选条件或搜索关键词</p>
    </div>
  );
}
