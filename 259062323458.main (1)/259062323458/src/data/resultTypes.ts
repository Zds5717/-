export interface ResultType {
  minScore: number;
  maxScore: number;
  title: string;
  subtitle: string;
  description: string;
  domain: string;
}

export const resultTypes: ResultType[] = [
  {
    minScore: 0,
    maxScore: 40,
    title: "极度服从者（M极）",
    subtitle: "低位信徒 / 附属物",
     description: "你拥有极度服从的天性，如同深渊中的虔诚信徒，在被控制和命令中获得灵魂的归属感。你渴望明确的指引和绝对的边界，愿意交出全部自主权以换取精神上的安宁。你的存在如同神域中最纯粹的奉献者，在黑暗中寻找被需要的价值，这种特质使你成为仪式中不可或缺的核心，但也需警惕在绝对服从中迷失自我。",
     domain: "Abyssos（深渊神域）"
   },
   {
     minScore: 41,
     maxScore: 80,
     title: "偏向服从（M）",
     subtitle: "普通信徒 / 奉献者",
     description: "你如同光辉神域中的普通信徒，总体倾向于服从但保留自我意识的火花。在大多数情况下，你愿意遵循神圣的指引，但在触及核心信念时也会温柔地表达立场。你善于在奉献与自我之间寻找平衡，如同神殿中的烛火，既温暖又不灼伤他人。这种特质使你成为神域社群的稳定力量，在和谐的奉献中实现自我价值。",
     domain: "Luminara（光辉神域）"
   },
   {
     minScore: 81,
     maxScore: 120,
     title: "双向切换（SM）",
     subtitle: "半神 / 灰域者",
     description: "你是游走于光明与黑暗之间的灰域半神，在支配与服从的边界自由穿梭。如同北欧神话中的Niflheim，你既不属于阿斯加德的光明，也不归属赫尔海姆的黑暗。这种双重特质使你能够理解神域中各种存在的本质，成为不同阵营间的桥梁。你在掌控与臣服中寻找平衡，在矛盾中获得力量，是神域中最神秘莫测的存在。",
     domain: "Niflheim（北欧灰域神）"
   },
   {
     minScore: 121,
     maxScore: 150,
     title: "偏向支配（S）",
     subtitle: "高阶支配者",
     description: "你如同英灵殿中的勇士，具有明显的支配倾向，天生适合站在神域的高阶位置。你善于制定规则并引导他人，在危机中能保持冷静与决断。你的存在如同战场上的旗帜，自然吸引他人追随。在神域中，你是秩序的维护者和仪式的主持者，能够平衡力量与慈悲，在掌控中展现智慧，成为众人信赖的领导者。",
     domain: "Valhalla（英灵神域）"
   },
   {
     minScore: 151,
     maxScore: 160,
     title: "极端支配者（S极）",
     subtitle: "上位神 / 审判者",
     description: "你是阿斯加德神域中的上位神，拥有至高无上的支配天性和掌控欲。你的意志如同雷霆，决策如命运般不可逆转。在神域中，你是规则的制定者和审判者，不畏惧挑战任何权威，甚至敢于重塑神圣秩序。你的存在本身就是一种力量的象征，如同北欧神话中的奥丁，在智慧与力量之间达到完美平衡，成为所有神域居民敬畏的对象。",
     domain: "Asgard（阿斯加德神域）"
  }
];

export function getResultType(score: number): ResultType {
  return resultTypes.find(type => score >= type.minScore && score <= type.maxScore) || resultTypes[2];
}