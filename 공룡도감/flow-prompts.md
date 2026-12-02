# 꼬마 공룡 도감 — Google Flow 프롬프트 50종

`node make-prompts.js` 로 자동 생성된 문서예요. (dinos.js 를 고치면 다시 실행하세요.)

## 파일 저장 규칙

| 종류 | 저장 위치 | 예 |
|---|---|---|
| 사진 | `공룡도감/media/images/<파일이름>.jpg` (png·webp 가능) | `media/images/tyrannosaurus.jpg` |
| 영상 | `공룡도감/media/videos/<파일이름>.mp4` | `media/videos/tyrannosaurus.mp4` |

파일 이름만 맞으면 도감·퀴즈·키 재기 화면에 자동으로 나타나요. 화면 오른쪽 아래 **⚙️ 선생님** 버튼에서 몇 개가 준비됐는지 확인할 수 있어요.

## Flow 에이전트에게 한 번에 맡기기

Flow 에이전트 입력창에 아래 지시문을 붙여 넣고, 그 아래에 공룡 5~10마리씩의 프롬프트를 이어 붙이면 편해요.

```text
For each dinosaur below, first create ONE photorealistic still image (4:3) from the IMAGE prompt.
Then animate that image into an 8-second video (16:9) using the VIDEO prompt, so the dinosaur looks the same in both.
Keep everything calm and kid-friendly (no violence, no blood, no people, no text).
Name each output with the given file name.
```

---

## 1. 티라노사우루스 (Tyrannosaurus rex)

- 파일 이름: `tyrannosaurus` → `media/images/tyrannosaurus.jpg`, `media/videos/tyrannosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Tyrannosaurus rex: massive head, huge jaws with banana-sized teeth, tiny two-fingered arms, powerful hind legs, brown and olive skin with patches of fine feathers. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Tyrannosaurus rex (massive head, huge jaws with banana-sized teeth, tiny two-fingered arms, powerful hind legs, brown and olive skin with patches of fine feathers) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Tyrannosaurus rex walks slowly through a misty fern forest, stops, sniffs the air and lets out a deep rumbling roar. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 2. 트리케라톱스 (Triceratops)

- 파일 이름: `triceratops` → `media/images/triceratops.jpg`, `media/videos/triceratops.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Triceratops: three long facial horns, large bony neck frill, beak-like mouth, bulky four-legged body, earthy green-brown skin. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Triceratops (three long facial horns, large bony neck frill, beak-like mouth, bulky four-legged body, earthy green-brown skin) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Triceratops munches on low plants in a sunny meadow, then lifts its head and shakes its frill. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 3. 벨로키랍토르 (Velociraptor)

- 파일 이름: `velociraptor` → `media/images/velociraptor.jpg`, `media/videos/velociraptor.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Velociraptor: turkey-sized feathered body, long stiff tail, sickle-shaped toe claw, narrow snout, feathered arms like small wings. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Velociraptor (turkey-sized feathered body, long stiff tail, sickle-shaped toe claw, narrow snout, feathered arms like small wings) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Velociraptor runs quickly across desert sand dunes, stops and tilts its head curiously. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 4. 스테고사우루스 (Stegosaurus)

- 파일 이름: `stegosaurus` → `media/images/stegosaurus.jpg`, `media/videos/stegosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Stegosaurus: two rows of large diamond-shaped back plates, four spikes at the end of the tail, small head, arched back. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Stegosaurus (two rows of large diamond-shaped back plates, four spikes at the end of the tail, small head, arched back) in a lush Jurassic forest with tall conifers, ferns and a river. The Stegosaurus walks slowly along a riverbank and swings its spiky tail from side to side. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 5. 브라키오사우루스 (Brachiosaurus)

- 파일 이름: `brachiosaurus` → `media/images/brachiosaurus.jpg`, `media/videos/brachiosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Brachiosaurus: extremely long upright neck, front legs longer than back legs, small head with a bump on top, huge grey-green body. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Brachiosaurus (extremely long upright neck, front legs longer than back legs, small head with a bump on top, huge grey-green body) in a lush Jurassic forest with tall conifers, ferns and a river. The Brachiosaurus stretches its long neck up to eat leaves from the top of a tall conifer tree. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 6. 스피노사우루스 (Spinosaurus)

- 파일 이름: `spinosaurus` → `media/images/spinosaurus.jpg`, `media/videos/spinosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Spinosaurus: tall sail on its back, long crocodile-like snout, paddle-like tail, short legs, reddish sail. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Spinosaurus (tall sail on its back, long crocodile-like snout, paddle-like tail, short legs, reddish sail) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Spinosaurus wades through a shallow river and snaps at a big fish, splashing water. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 7. 안킬로사우루스 (Ankylosaurus)

- 파일 이름: `ankylosaurus` → `media/images/ankylosaurus.jpg`, `media/videos/ankylosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Ankylosaurus: wide low body covered in bony armor plates and spikes, heavy bony club at the tail tip, short sturdy legs. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Ankylosaurus (wide low body covered in bony armor plates and spikes, heavy bony club at the tail tip, short sturdy legs) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Ankylosaurus waddles through a forest clearing and swings its club tail gently. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 8. 디플로도쿠스 (Diplodocus)

- 파일 이름: `diplodocus` → `media/images/diplodocus.jpg`, `media/videos/diplodocus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Diplodocus: very long horizontal neck and extremely long whip-like tail, small head with peg teeth, four column-like legs. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Diplodocus (very long horizontal neck and extremely long whip-like tail, small head with peg teeth, four column-like legs) in a lush Jurassic forest with tall conifers, ferns and a river. The Diplodocus walks slowly across an open plain with a herd, its long tail swaying. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 9. 알로사우루스 (Allosaurus)

- 파일 이름: `allosaurus` → `media/images/allosaurus.jpg`, `media/videos/allosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Allosaurus: large two-legged predator, small horn ridges above the eyes, three-fingered clawed arms, striped tan skin. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Allosaurus (large two-legged predator, small horn ridges above the eyes, three-fingered clawed arms, striped tan skin) in a lush Jurassic forest with tall conifers, ferns and a river. The Allosaurus walks through tall ferns, looks around and opens its mouth in a quiet growl. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 10. 파라사우롤로푸스 (Parasaurolophus)

- 파일 이름: `parasaurolophus` → `media/images/parasaurolophus.jpg`, `media/videos/parasaurolophus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Parasaurolophus: long hollow tube-shaped crest curving back from the head, duck-like beak, can walk on two or four legs. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Parasaurolophus (long hollow tube-shaped crest curving back from the head, duck-like beak, can walk on two or four legs) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Parasaurolophus raises its head and makes a trumpet-like call near a lake. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 11. 파키케팔로사우루스 (Pachycephalosaurus)

- 파일 이름: `pachycephalosaurus` → `media/images/pachycephalosaurus.jpg`, `media/videos/pachycephalosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Pachycephalosaurus: thick dome-shaped skull ringed with small knobs and spikes, walks on two legs, stiff tail. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Pachycephalosaurus (thick dome-shaped skull ringed with small knobs and spikes, walks on two legs, stiff tail) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Pachycephalosaurus walks on a rocky hill, bobs its domed head and gently bumps a tree stump. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 12. 이구아노돈 (Iguanodon)

- 파일 이름: `iguanodon` → `media/images/iguanodon.jpg`, `media/videos/iguanodon.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Iguanodon: large plant-eater with a spiky thumb claw, horse-like head, sturdy body, walks on four legs. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Iguanodon (large plant-eater with a spiky thumb claw, horse-like head, sturdy body, walks on four legs) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Iguanodon eats plants beside a stream and then stands up on two legs to look around. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 13. 아파토사우루스 (Apatosaurus)

- 파일 이름: `apatosaurus` → `media/images/apatosaurus.jpg`, `media/videos/apatosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Apatosaurus: thick heavy long neck, massive body, long tail, elephant-like legs. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Apatosaurus (thick heavy long neck, massive body, long tail, elephant-like legs) in a lush Jurassic forest with tall conifers, ferns and a river. The Apatosaurus lowers its thick neck to drink water from a calm lake. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 14. 아르헨티노사우루스 (Argentinosaurus)

- 파일 이름: `argentinosaurus` → `media/images/argentinosaurus.jpg`, `media/videos/argentinosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Argentinosaurus: gigantic long-necked sauropod, enormous body, tiny head compared to its size, wrinkled grey skin. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Argentinosaurus (gigantic long-necked sauropod, enormous body, tiny head compared to its size, wrinkled grey skin) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Argentinosaurus walks slowly across a wide plain, its giant footsteps shaking the ground. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 15. 카르노타우루스 (Carnotaurus)

- 파일 이름: `carnotaurus` → `media/images/carnotaurus.jpg`, `media/videos/carnotaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Carnotaurus: two bull-like horns above the eyes, short deep skull, extremely tiny arms, long legs, bumpy scaly skin. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Carnotaurus (two bull-like horns above the eyes, short deep skull, extremely tiny arms, long legs, bumpy scaly skin) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Carnotaurus jogs across a dry plain, then stops and turns its horned head toward the camera. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 16. 딜로포사우루스 (Dilophosaurus)

- 파일 이름: `dilophosaurus` → `media/images/dilophosaurus.jpg`, `media/videos/dilophosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Dilophosaurus: slender two-legged predator with two thin rounded crests on top of its head, long neck, no neck frill. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Dilophosaurus (slender two-legged predator with two thin rounded crests on top of its head, long neck, no neck frill) in a lush Jurassic forest with tall conifers, ferns and a river. The Dilophosaurus walks along a sandy shoreline and turns its crested head in the sunlight. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 17. 기가노토사우루스 (Giganotosaurus)

- 파일 이름: `giganotosaurus` → `media/images/giganotosaurus.jpg`, `media/videos/giganotosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Giganotosaurus: giant two-legged predator, long narrow head, blade-like teeth, three-fingered arms, grey-brown skin. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Giganotosaurus (giant two-legged predator, long narrow head, blade-like teeth, three-fingered arms, grey-brown skin) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Giganotosaurus walks through a dry forest, lowers its head and sniffs the ground. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 18. 콤프소그나투스 (Compsognathus)

- 파일 이름: `compsognathus` → `media/images/compsognathus.jpg`, `media/videos/compsognathus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Compsognathus: chicken-sized slender dinosaur, long tail, small pointed head, light fluffy covering. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Compsognathus (chicken-sized slender dinosaur, long tail, small pointed head, light fluffy covering) in a lush Jurassic forest with tall conifers, ferns and a river. The Compsognathus darts between rocks chasing a tiny lizard, then stops and looks up. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 19. 오비랍토르 (Oviraptor)

- 파일 이름: `oviraptor` → `media/images/oviraptor.jpg`, `media/videos/oviraptor.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Oviraptor: feathered bird-like dinosaur with a parrot-like toothless beak, crest on its head, feathered arms. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Oviraptor (feathered bird-like dinosaur with a parrot-like toothless beak, crest on its head, feathered arms) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Oviraptor sits on a nest of eggs and gently spreads its feathered arms over them. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 20. 갈리미무스 (Gallimimus)

- 파일 이름: `gallimimus` → `media/images/gallimimus.jpg`, `media/videos/gallimimus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Gallimimus: ostrich-like body, long neck, small toothless beak, long slender legs, light feathers. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Gallimimus (ostrich-like body, long neck, small toothless beak, long slender legs, light feathers) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Gallimimus runs fast in a group across an open plain, dust flying up. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 21. 테리지노사우루스 (Therizinosaurus)

- 파일 이름: `therizinosaurus` → `media/images/therizinosaurus.jpg`, `media/videos/therizinosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Therizinosaurus: pot-bellied feathered body, extremely long scythe-like claws on its hands, small head with a beak, long neck. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Therizinosaurus (pot-bellied feathered body, extremely long scythe-like claws on its hands, small head with a beak, long neck) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Therizinosaurus uses its long claws to gently pull down a tree branch and nibble leaves. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 22. 바리오닉스 (Baryonyx)

- 파일 이름: `baryonyx` → `media/images/baryonyx.jpg`, `media/videos/baryonyx.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Baryonyx: long crocodile-like snout, large hooked thumb claw, two-legged body, greenish skin. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Baryonyx (long crocodile-like snout, large hooked thumb claw, two-legged body, greenish skin) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Baryonyx stands at the edge of a river and scoops a fish out of the water with its claw. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 23. 미크로랍토르 (Microraptor)

- 파일 이름: `microraptor` → `media/images/microraptor.jpg`, `media/videos/microraptor.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Microraptor: crow-sized dinosaur with glossy iridescent black feathers, wings on both arms and legs, long feathered tail. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Microraptor (crow-sized dinosaur with glossy iridescent black feathers, wings on both arms and legs, long feathered tail) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Microraptor glides from one tree branch to another in a forest, wings spread wide. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 24. 데이노니쿠스 (Deinonychus)

- 파일 이름: `deinonychus` → `media/images/deinonychus.jpg`, `media/videos/deinonychus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Deinonychus: medium feathered predator with a large sickle-shaped toe claw, stiff long tail, feathered arms. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Deinonychus (medium feathered predator with a large sickle-shaped toe claw, stiff long tail, feathered arms) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Deinonychus walks with two companions through tall grass, looking alert. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 25. 프로토케라톱스 (Protoceratops)

- 파일 이름: `protoceratops` → `media/images/protoceratops.jpg`, `media/videos/protoceratops.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Protoceratops: sheep-sized four-legged plant-eater, parrot-like beak, small neck frill, no long horns, sandy colored skin. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Protoceratops (sheep-sized four-legged plant-eater, parrot-like beak, small neck frill, no long horns, sandy colored skin) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Protoceratops nibbles desert shrubs and then looks up as the wind blows sand. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 26. 마이아사우라 (Maiasaura)

- 파일 이름: `maiasaura` → `media/images/maiasaura.jpg`, `media/videos/maiasaura.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Maiasaura: duck-billed plant-eater with a small crest above the eyes, standing beside a mud nest with baby dinosaurs. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Maiasaura (duck-billed plant-eater with a small crest above the eyes, standing beside a mud nest with baby dinosaurs) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Maiasaura gently lowers its head to a nest of baby dinosaurs and brings them leaves. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 27. 에드몬토사우루스 (Edmontosaurus)

- 파일 이름: `edmontosaurus` → `media/images/edmontosaurus.jpg`, `media/videos/edmontosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Edmontosaurus: large duck-billed dinosaur with a broad flat beak, long body, walks on four legs, soft fleshy comb on its head. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Edmontosaurus (large duck-billed dinosaur with a broad flat beak, long body, walks on four legs, soft fleshy comb on its head) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Edmontosaurus grazes with a large herd beside a river at sunrise. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 28. 스티라코사우루스 (Styracosaurus)

- 파일 이름: `styracosaurus` → `media/images/styracosaurus.jpg`, `media/videos/styracosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Styracosaurus: one long nose horn, neck frill crowned with six long spikes, bulky four-legged body. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Styracosaurus (one long nose horn, neck frill crowned with six long spikes, bulky four-legged body) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Styracosaurus walks through tall grass and proudly lifts its spiky frill. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 29. 켄트로사우루스 (Kentrosaurus)

- 파일 이름: `kentrosaurus` → `media/images/kentrosaurus.jpg`, `media/videos/kentrosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Kentrosaurus: small stegosaur with plates on its neck and back turning into long sharp spikes down the hips and tail, shoulder spikes. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Kentrosaurus (small stegosaur with plates on its neck and back turning into long sharp spikes down the hips and tail, shoulder spikes) in a lush Jurassic forest with tall conifers, ferns and a river. The Kentrosaurus walks through an African forest and swishes its spiked tail. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 30. 케라토사우루스 (Ceratosaurus)

- 파일 이름: `ceratosaurus` → `media/images/ceratosaurus.jpg`, `media/videos/ceratosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Ceratosaurus: two-legged predator with a single horn on its nose, small horns above the eyes, row of small bony bumps along its back. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Ceratosaurus (two-legged predator with a single horn on its nose, small horns above the eyes, row of small bony bumps along its back) in a lush Jurassic forest with tall conifers, ferns and a river. The Ceratosaurus walks along a muddy riverbank and looks into the water. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 31. 코리토사우루스 (Corythosaurus)

- 파일 이름: `corythosaurus` → `media/images/corythosaurus.jpg`, `media/videos/corythosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Corythosaurus: duck-billed dinosaur with a tall rounded helmet-shaped crest on its head, colorful crest. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Corythosaurus (duck-billed dinosaur with a tall rounded helmet-shaped crest on its head, colorful crest) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Corythosaurus calls out loudly near a forest swamp, its crest catching the sunlight. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 32. 코엘로피시스 (Coelophysis)

- 파일 이름: `coelophysis` → `media/images/coelophysis.jpg`, `media/videos/coelophysis.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Coelophysis: slender lightweight two-legged dinosaur, long narrow head, long neck and tail. Full body visible, standing in a dry Triassic landscape with red soil, early conifers and cycads. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Coelophysis (slender lightweight two-legged dinosaur, long narrow head, long neck and tail) in a dry Triassic landscape with red soil, early conifers and cycads. The Coelophysis runs in a small group along a dry riverbed in the early morning. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 33. 플라테오사우루스 (Plateosaurus)

- 파일 이름: `plateosaurus` → `media/images/plateosaurus.jpg`, `media/videos/plateosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Plateosaurus: early long-necked dinosaur walking on two hind legs, grasping hands with thumb claws, small head. Full body visible, standing in a dry Triassic landscape with red soil, early conifers and cycads. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Plateosaurus (early long-necked dinosaur walking on two hind legs, grasping hands with thumb claws, small head) in a dry Triassic landscape with red soil, early conifers and cycads. The Plateosaurus stands on two legs and grabs leaves from a low tree with its hands. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 34. 헤레라사우루스 (Herrerasaurus)

- 파일 이름: `herrerasaurus` → `media/images/herrerasaurus.jpg`, `media/videos/herrerasaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Herrerasaurus: early two-legged predator, long narrow skull, sharp teeth, long tail, mottled brown skin. Full body visible, standing in a dry Triassic landscape with red soil, early conifers and cycads. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Herrerasaurus (early two-legged predator, long narrow skull, sharp teeth, long tail, mottled brown skin) in a dry Triassic landscape with red soil, early conifers and cycads. The Herrerasaurus walks through a Triassic valley with strange early plants and looks around. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 35. 에오랍토르 (Eoraptor)

- 파일 이름: `eoraptor` → `media/images/eoraptor.jpg`, `media/videos/eoraptor.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Eoraptor: small dog-sized early dinosaur, two legs, slender body, small head, long tail. Full body visible, standing in a dry Triassic landscape with red soil, early conifers and cycads. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Eoraptor (small dog-sized early dinosaur, two legs, slender body, small head, long tail) in a dry Triassic landscape with red soil, early conifers and cycads. The Eoraptor scurries across reddish ground at dawn and sniffs a plant. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 36. 마멘키사우루스 (Mamenchisaurus)

- 파일 이름: `mamenchisaurus` → `media/images/mamenchisaurus.jpg`, `media/videos/mamenchisaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Mamenchisaurus: sauropod with an extraordinarily long neck making up half its body length, small head, long tail. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Mamenchisaurus (sauropod with an extraordinarily long neck making up half its body length, small head, long tail) in a lush Jurassic forest with tall conifers, ferns and a river. The Mamenchisaurus swings its incredibly long neck across a lake to reach plants on the other side. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 37. 아마르가사우루스 (Amargasaurus)

- 파일 이름: `amargasaurus` → `media/images/amargasaurus.jpg`, `media/videos/amargasaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Amargasaurus: medium sauropod with two parallel rows of long spines along its neck and back, short neck. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Amargasaurus (medium sauropod with two parallel rows of long spines along its neck and back, short neck) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Amargasaurus walks slowly through a dry valley, the spines on its neck clearly visible. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 38. 유타랍토르 (Utahraptor)

- 파일 이름: `utahraptor` → `media/images/utahraptor.jpg`, `media/videos/utahraptor.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Utahraptor: large heavily built feathered raptor, big sickle claw on each foot, feathered arms. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Utahraptor (large heavily built feathered raptor, big sickle claw on each foot, feathered arms) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Utahraptor walks through a snowy pine forest, fluffing its feathers. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 39. 알베르토사우루스 (Albertosaurus)

- 파일 이름: `albertosaurus` → `media/images/albertosaurus.jpg`, `media/videos/albertosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Albertosaurus: slimmer relative of T. rex, long legs, two-fingered arms, deep jaws. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Albertosaurus (slimmer relative of T. rex, long legs, two-fingered arms, deep jaws) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Albertosaurus walks with another of its kind along a forest edge. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 40. 타르보사우루스 (Tarbosaurus)

- 파일 이름: `tarbosaurus` → `media/images/tarbosaurus.jpg`, `media/videos/tarbosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Tarbosaurus: large tyrannosaur similar to T. rex but with a narrower skull, very tiny arms. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Tarbosaurus (large tyrannosaur similar to T. rex but with a narrower skull, very tiny arms) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Tarbosaurus walks across a Gobi riverbank and lets out a deep roar. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 41. 코리아케라톱스 (Koreaceratops)

- 파일 이름: `koreaceratops` → `media/images/koreaceratops.jpg`, `media/videos/koreaceratops.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Koreaceratops: small two-legged horned dinosaur relative, parrot-like beak, tall flattened tail, small and cute. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Koreaceratops (small two-legged horned dinosaur relative, parrot-like beak, tall flattened tail, small and cute) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Koreaceratops walks along a lake shore and dips its tall tail into the water. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 42. 부경고사우루스 (Pukyongosaurus)

- 파일 이름: `pukyongosaurus` → `media/images/pukyongosaurus.jpg`, `media/videos/pukyongosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Pukyongosaurus: long-necked sauropod with a long tail and column-like legs, in a Korean coastal landscape. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Pukyongosaurus (long-necked sauropod with a long tail and column-like legs, in a Korean coastal landscape) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Pukyongosaurus walks along a Korean seaside cliff and lowers its neck to eat ferns. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 43. 오우라노사우루스 (Ouranosaurus)

- 파일 이름: `ouranosaurus` → `media/images/ouranosaurus.jpg`, `media/videos/ouranosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Ouranosaurus: plant-eater with a tall sail or hump along its back, duck-like snout, thumb spike. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Ouranosaurus (plant-eater with a tall sail or hump along its back, duck-like snout, thumb spike) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Ouranosaurus walks across a hot river delta, sunlight shining through its back sail. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 44. 에우오플로케팔루스 (Euoplocephalus)

- 파일 이름: `euoplocephalus` → `media/images/euoplocephalus.jpg`, `media/videos/euoplocephalus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Euoplocephalus: armored dinosaur covered in bony plates and spikes, bony eyelids, heavy tail club. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Euoplocephalus (armored dinosaur covered in bony plates and spikes, bony eyelids, heavy tail club) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Euoplocephalus walks slowly through a forest, then swings its tail club. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 45. 프시타코사우루스 (Psittacosaurus)

- 파일 이름: `psittacosaurus` → `media/images/psittacosaurus.jpg`, `media/videos/psittacosaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Psittacosaurus: small two-legged dinosaur with a parrot-like beak, small horns on the cheeks, bristles on top of its tail. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Psittacosaurus (small two-legged dinosaur with a parrot-like beak, small horns on the cheeks, bristles on top of its tail) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Psittacosaurus sits by a stream cracking seeds with its beak. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 46. 트루돈 (Troodon)

- 파일 이름: `troodon` → `media/images/troodon.jpg`, `media/videos/troodon.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Troodon: slender feathered dinosaur with very large forward-facing eyes, long legs. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Troodon (slender feathered dinosaur with very large forward-facing eyes, long legs) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Troodon looks around under a moonlit sky with its big eyes shining. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 47. 수코미무스 (Suchomimus)

- 파일 이름: `suchomimus` → `media/images/suchomimus.jpg`, `media/videos/suchomimus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Suchomimus: crocodile-like narrow snout, low ridge on its back, big thumb claws, long arms. Full body visible, standing in a Late Cretaceous landscape with ferns, flowering plants and distant hills. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Suchomimus (crocodile-like narrow snout, low ridge on its back, big thumb claws, long arms) in a Late Cretaceous landscape with ferns, flowering plants and distant hills. The Suchomimus stands in a shallow river and catches a fish with its long snout. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 48. 카마라사우루스 (Camarasaurus)

- 파일 이름: `camarasaurus` → `media/images/camarasaurus.jpg`, `media/videos/camarasaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Camarasaurus: sauropod with a short boxy head, medium-length neck, bulky body. Full body visible, standing in a lush Jurassic forest with tall conifers, ferns and a river. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Camarasaurus (sauropod with a short boxy head, medium-length neck, bulky body) in a lush Jurassic forest with tall conifers, ferns and a river. The Camarasaurus chews tough leaves while a herd walks in the background. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 49. 프테라노돈 (Pteranodon)

- 파일 이름: `pteranodon` → `media/images/pteranodon.jpg`, `media/videos/pteranodon.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Pteranodon: flying reptile with huge leathery wings (7 m wingspan), long toothless beak, long backward-pointing head crest. Full body visible, standing in a prehistoric coastline sky above the sea. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Pteranodon (flying reptile with huge leathery wings (7 m wingspan), long toothless beak, long backward-pointing head crest) in a prehistoric coastline sky above the sea. The Pteranodon soars over the ocean, then swoops down to skim the water surface. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```

## 50. 모사사우루스 (Mosasaurus)

- 파일 이름: `mosasaurus` → `media/images/mosasaurus.jpg`, `media/videos/mosasaurus.mp4`

**IMAGE**
```text
Photorealistic wildlife photograph of a Mosasaurus: giant sea reptile with flippers, long streamlined body, crocodile-like head, shark-like tail fin. Full body visible, standing in a sunlit prehistoric ocean. Natural daylight, National Geographic documentary style, shot on a full-frame camera with a telephoto lens, sharp focus, realistic skin texture, 4:3 framing. Friendly and calm mood for young children, no blood, no violence, no people, no text, no watermark.
```

**VIDEO**
```text
Photorealistic nature documentary shot of a Mosasaurus (giant sea reptile with flippers, long streamlined body, crocodile-like head, shark-like tail fin) in a sunlit prehistoric ocean. The Mosasaurus glides gracefully through blue ocean water with sunlight rays above. Slow smooth camera movement, natural light, realistic motion and ambient nature sounds. Calm and gentle, suitable for kindergarten children: no fighting, no blood, no scary close-ups, no people, no text.
```
