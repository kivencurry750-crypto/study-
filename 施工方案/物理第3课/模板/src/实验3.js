  // ================= 三个实验。照 第3课_定稿.md 的“动手实验设计”写；写法照第 1 课 模板/src/实验.js 的实验一 =================
  const labTodo = (A, name) => ({ S: { drag: '' }, step() {}, down() {}, move() {}, up() {}, act() {}, cue: () => null, tasks: () => [false], panel: () => '', ask: () => null, draw: H => H.room() + H.txt(590, 380, name + ' 还没做', 80, '#dc2626') });
  const LABS = {
    dry: { name: '晾一晾', sub: '怎么让湿手帕干得最快？', vb: [0, 0, 1200, 800], tasks: ['比一比：晒一晒', '比一比：摊一摊', '比一比：吹一吹', '看看记录'], hello: 'd_hello', cover: H => H.room(560) + H.glass(640, 500, 280, 300, .6, '#7dd3fc'), make: A => labTodo(A, '实验一') },
    cool: { name: '凉一凉', sub: '水蒸发的时候，温度会怎么变？', vb: [0, 0, 1200, 800], tasks: ['包上湿棉球', '点扇子，一起吹风', '看红线怎么变'], hello: 'c_hello', cover: H => H.room(560), make: A => labTodo(A, '实验二') },
    boil: { name: '烧开水', sub: '水烧开了，继续加热会更烫吗？', vb: [0, 0, 1200, 800], tasks: ['放好温度计', '点炉子，开火', '看水沸腾', '看温度线走平', '点炉子，关火'], hello: 'f_hello', cover: H => H.room(560) + H.glass(640, 500, 280, 300, .6, '#7dd3fc', H.bubbles(640, 490, 200, 150, 1)), make: A => labTodo(A, '实验三') }
  };
