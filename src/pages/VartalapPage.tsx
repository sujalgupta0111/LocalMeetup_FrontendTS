import React from "react";
import { LeftSidebar } from '@/components/mycomponents/vartalap/chat/sidebar/LeftSidebar';
import { CenterPanel } from '@/components/mycomponents/vartalap/chat/CenterPanel';
import { RightPanel } from '../components/mycomponents/vartalap/chat/RightPanel';
import { useWebSocket } from '@/hooks/useWebSckets';

export const VartalapPage: React.FC = () => {
  const { sendTyping } = useWebSocket();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100 dark:bg-slate-950">
      <LeftSidebar />
      <CenterPanel sendTyping={sendTyping} />
      <RightPanel />
    </div>
  );
};

export default VartalapPage;