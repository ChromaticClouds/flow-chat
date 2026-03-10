import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const ChatHeader = () => {
  return (
    <CardHeader className="border-b">
      <CardTitle>공개채팅방</CardTitle>
      <CardDescription>우리들만의 소통 공간</CardDescription>
    </CardHeader>
  );
};
