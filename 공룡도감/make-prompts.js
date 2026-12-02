// dinos.js 데이터로 Google Flow 프롬프트 문서(flow-prompts.md)를 만들어요.
// 사용법: node make-prompts.js
const fs = require('fs');
const path = require('path');
const window = {};
eval(fs.readFileSync(path.join(__dirname, 'dinos.js'), 'utf8'));
const D = window.DINOS;

const SCENE = {
  triassic: 'a dry Triassic landscape with red soil, early conifers and cycads',
  jurassic: 'a lush Jurassic forest with tall conifers, ferns and a river',
  cretaceous: 'a Late Cretaceous landscape with ferns, flowering plants and distant hills',
};
const SEA = 'a sunlit prehistoric ocean';
const SKY = 'a prehistoric coastline sky above the sea';

const scene = d => d.where === 'sea' ? SEA : d.where === 'sky' && d.relative ? SKY : SCENE[d.period];

const image = d =>
  `Photorealistic wildlife photograph of a ${d.en}: ${d.look}. ` +
  `Full body visible, standing in ${scene(d)}. Natural daylight, National Geographic documentary style, ` +
  `shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. ` +
  `Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.`;

const video = d =>
  `Photorealistic nature documentary shot of a ${d.en} (${d.look}) in ${scene(d)}. ` +
  `The ${d.en} ${d.act}. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. ` +
  `Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.`;

let md = `# 꼬마 공룡 도감 — Google Flow 프롬프트 50종

\`node make-prompts.js\` 로 자동 생성된 문서예요. (dinos.js 를 고치면 다시 실행하세요.)

## 파일 저장 규칙

| 종류 | 저장 위치 | 예 |
|---|---|---|
| 사진 | \`공룡도감/media/images/<파일이름>.jpg\` (png·webp 가능) | \`media/images/tyrannosaurus.jpg\` |
| 영상 | \`공룡도감/media/videos/<파일이름>.mp4\` | \`media/videos/tyrannosaurus.mp4\` |

파일 이름만 맞으면 도감·퀴즈·키 재기 화면에 자동으로 나타나요. 화면 오른쪽 아래 **⚙️ 선생님** 버튼에서 몇 개가 준비됐는지 확인할 수 있어요.

## Flow 에이전트에게 한 번에 맡기기

Flow 에이전트 입력창에 아래 지시문을 붙여 넣고, 그 아래에 공룡 5~10마리씩의 프롬프트를 이어 붙이면 편해요.

\`\`\`text
For each dinosaur below, first create ONE photorealistic still image (4:3) from the IMAGE prompt.
Then animate that image into an 8-second video (16:9) using the VIDEO prompt, so the dinosaur looks the same in both.
Keep everything calm and kid-friendly (no violence, no blood, no people, no text).
Name each output with the given file name.
\`\`\`

---
`;

D.forEach((d, i) => {
  md += `
## ${i + 1}. ${d.ko} (${d.en})

- 파일 이름: \`${d.id}\` → \`media/images/${d.id}.jpg\`, \`media/videos/${d.id}.mp4\`

**IMAGE**
\`\`\`text
${image(d)}
\`\`\`

**VIDEO**
\`\`\`text
${video(d)}
\`\`\`
`;
});

fs.writeFileSync(path.join(__dirname, 'flow-prompts.md'), md);
console.log(`flow-prompts.md 생성 완료 (${D.length}종)`);
