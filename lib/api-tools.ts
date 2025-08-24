interface ObstacleAlert {
  type: string; // loại rào cản
  severity: string; // mức độ nghiêm trọng
  distance: number; // khoảng cách (mét)
  direction: string; // hướng tương đối
  description: string; // mô tả
  action: string; // hành động
}

interface NavigationGuidance {
  instruction: string; // hướng dẫn
  direction: string; // hướng tương đối
}

// Mock API Functions for Walking Assistant
// gửi cảnh báo chướng ngại vật
export function sendObstacleAlert(): void {
  console.log("🚨 OBSTACLE ALERT:");
}

// dẫn đường
export function sendNavigationGuidance(): void {
  console.log("🧭 NAVIGATION GUIDANCE:");
}
