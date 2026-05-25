export default function HomeFooter() {
  return (
    <div className="w-full p-4 flex flex-col gap-[5px] justify-center items-center">
      <div className="flex items-center gap-4 text-[#262626] text-xs">
        <div className="hover:underline cursor-pointer" data-track-id="Home_User_Agreement">
          用户协议
        </div>
        <div className="hover:underline cursor-pointer" data-track-id="Home_Privacy_Policy">
          隐私政策
        </div>
        <div className="hover:underline cursor-pointer">算法及模型备案信息</div>
      </div>
      <div className="select-none flex gap-2.5 text-[#8C8C8C] items-center text-[11px]">
        <a
          href="https://beian.miit.gov.cn/"
          target="_blank"
          rel="noreferrer"
          className="hover:underline"
        >
          京ICP备2023001407号-11
        </a>
        <span className="bg-[rgba(0,0,0,0.05)] mx-2.5 w-px h-3 inline-block" />
        <a
          href="http://www.beian.gov.cn/"
          target="_blank"
          rel="noreferrer"
          className="hover:underline"
        >
          京公网安备11010502058009号
        </a>
      </div>
    </div>
  );
}
