  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC =================
  // 画布 1280×720，看得见的部分是 x 160~1120、y 56~664。没回答、没点开时，图里不能露出答案
  const VIO = '#7c3aed', WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
  const picTodo = k => H => H.room() + H.txt(640, 350, '还没画：' + k, 70, '#dc2626');
  const QP = {
    swim: picTodo('swim'),
    dish: picTodo('dish'),
    dryer: picTodo('dryer'),
    two: picTodo('two'),
    off: picTodo('off'),
    pots: picTodo('pots')
  };
  // 知识卡：(H, o) => 画，o = 点开答案了没有。点开前后必须是两张不一样的图
  const CP = {
    vapor: picTodo('vapor'),
    cool: picTodo('cool'),
    fast: picTodo('fast'),
    diff: picTodo('diff'),
    flat: picTodo('flat'),
    small: picTodo('small')
  };
  // 总结卡小图标，画布 120×100
  const IC = {
    vapor: H => H.txt(60, 50, '？', 50, '#dc2626'),
    cool: H => H.txt(60, 50, '？', 50, '#dc2626'),
    fast: H => H.txt(60, 50, '？', 50, '#dc2626'),
    boil: H => H.txt(60, 50, '？', 50, '#dc2626'),
    small: H => H.txt(60, 50, '？', 50, '#dc2626')
  };
