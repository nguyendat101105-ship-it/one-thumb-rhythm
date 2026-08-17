# One-Thumb Rhythm Runner

HTML5 rhythm runner cho YouTube Playables.

## Tech Stack

- **TypeScript** 5.x
- **Phaser** 3.80.x
- **Vite** 5.x
- Target: YouTube Playables (fallback: Poki, CrazyGames)

## Quick Start

```bash
npm install
npm run dev       # dev server ở http://localhost:5173
npm run build     # production build → dist/
npm run zip       # đóng gói ZIP để submit Playables
```

## Cấu trúc project

```
src/
  main.ts                    # Entry point
  config/
    constants.ts             # Magic numbers tập trung ở đây
  sdk/
    IPlatformAdapter.ts      # Interface chung
    LocalAdapter.ts          # Dev mode (localStorage, fake ads)
    PlayablesAdapter.ts      # YouTube Playables SDK
    index.ts                 # Factory function
  scenes/
    BootScene.ts             # firstFrameReady, ẩn splash
    PreloadScene.ts          # Load asset, gameReady
    MenuScene.ts             # Title screen
    GameScene.ts             # Core gameplay
  systems/
    InputManager.ts          # Unify touch + keyboard → "tap" event
  data/                      # (chưa có) Beat charts JSON
public/
  assets/                    # (chưa có) Sprite, audio, font
```

## Nguyên tắc thiết kế

- **Adapter pattern cho SDK**: game code không bao giờ gọi thẳng SDK platform. Đổi platform = đổi 1 dòng ở `sdk/index.ts`.
- **Rhythm timing**: bắt buộc dùng Web Audio API `AudioContext.currentTime` (sẽ thêm ở Tuần 2). KHÔNG dùng `setTimeout` / `Date.now()`.
- **Bundle < 30 MB**: initial payload phải dưới 30 MB để pass Playables certification.

## Roadmap

- [x] Tuần 1: Scaffold, SDK adapter, character nhảy
- [ ] Tuần 2: RhythmClock (Web Audio), ChartParser, spawn obstacle theo beat
- [ ] Tuần 3: 6 bài nhạc, chart authoring tool, character skins
- [ ] Tuần 4: Playables SDK integration, certification prep, submit

## Hướng dẫn setup cho beginner

Xem file `HUONG_DAN_SETUP.md` (tiếng Việt, chi tiết từng bước).
