"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function AvailabilityDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="lg">
          작업 가능 여부
        </Button>
      </DialogTrigger>
      <DialogContent>
        <div className="space-y-4">
          <DialogTitle className="font-display text-xl">
            현재 새로운 프로젝트를 받고 있습니다.
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            제품 UI, 인터랙션 시스템, 디자인 시스템 구축을 진행합니다. 간단한
            브리프나 일정과 함께 연락해 주세요.
          </DialogDescription>
        </div>
      </DialogContent>
    </Dialog>
  );
}
