export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    score: number;
    optionLabel: string;
  }[];
}

export const quizQuestions: Question[] = [
  {
    id: 1,
    text: "一次试炼中，你被要求在身上写下一个属于你的羞耻身份（如“道具”、“供物”等），并站在仪式门口接受拍照存档。你最真实的反应是？",
    options: [
      { optionLabel: "A", text: "写下最下贱的词，还想自己再加一句“随时可用”", score: 0 },
      { optionLabel: "B", text: "手有点抖，选了一个羞耻但还算能接受的称呼", score: 1 },
      { optionLabel: "C", text: "挑了一个模糊的词，希望别人看不懂", score: 2 },
      { optionLabel: "D", text: "写得干脆，但盯着镜头时笑得很轻：“拍清楚点。”", score: 3 },
      { optionLabel: "E", text: "把笔递回去：“这种标签，适合贴在你脸上。”", score: 4 }
    ]
  },
  {
    id: 2,
    text: "当有人说：“从现在起，你没有自由了。”你第一反应是？",
    options: [
      { optionLabel: "A", text: "低头沉默，内心反而安心到发烫", score: 0 },
      { optionLabel: "B", text: "脑子空了一秒，嘴上想否认但身体动不了", score: 1 },
      { optionLabel: "C", text: "心里一震，试图从语气判断对方能不能真的做到", score: 2 },
      { optionLabel: "D", text: "看着他：“你知道你说这句话要承担什么吗？”", score: 3 },
      { optionLabel: "E", text: "回答：“不如你先证明你有资格这样说。”", score: 4 }
    ]
  },
  {
    id: 3,
    text: "在一次公开测试中，你被要求用一句话来描述自己，所有人都在等待你开口。你会？",
    options: [
      { optionLabel: "A", text: "脸红到发烫，小声说：“我是被随便用的废物。”", score: 0 },
      { optionLabel: "B", text: "低头颤抖着说：“……我是没人要的小东西。”", score: 1 },
      { optionLabel: "C", text: "犹豫几秒，含糊地说：“我……只是个路人。”", score: 2 },
      { optionLabel: "D", text: "直视全场，冷声说：“我，是谁都别想指使的人。”", score: 3 },
      { optionLabel: "E", text: "走到中央，冷笑：“我就是让你们全跪下的主。”", score: 4 }
    ]
  },
  {
    id: 4,
    text: "当你与一个人初识，你更容易被哪种气质打动或吸引？",
    options: [
      { optionLabel: "A", text: "看起来乖、反应慢半拍、会脸红的人", score: 4 },
      { optionLabel: "B", text: "表面听话但总忍不住想挑战权威的人", score: 3 },
      { optionLabel: "C", text: "情绪沉稳但眼神能打，有博弈感的人", score: 2 },
      { optionLabel: "D", text: "很会带节奏，说话让人不自觉想回应", score: 1 },
      { optionLabel: "E", text: "一开口就带命令口吻的人，压迫感强烈", score: 0 }
    ]
  },
  {
    id: 5,
    text: "你被安排执行一个羞耻任务，中途失败了。全场安静，对方停下动作盯着你，一句话也没说。你最可能？",
    options: [
      { optionLabel: "A", text: "低头开口：“我知道我不够好，请你惩罚我。”", score: 0 },
      { optionLabel: "B", text: "慌了神，嘴巴张了几次，只挤出几句断断续续的解释", score: 1 },
      { optionLabel: "C", text: "心跳加快，僵在原地，偷偷观察他脸色再慢慢站回原位", score: 2 },
      { optionLabel: "D", text: "冷冷直视他：“想让我认错？你得先让我信服。”", score: 3 },
      { optionLabel: "E", text: "向前一步，冷笑：“盯着我干嘛？跪下，我教你什么叫合格。”", score: 4 }
    ]
  },
  {
    id: 6,
    text: "假设你未来一年只能以一种方式与人相处，你更能接受哪种状态？",
    options: [
      { optionLabel: "A", text: "长期顺从，有人安排我做什么我就照做", score: 0 },
      { optionLabel: "B", text: "主要听从安排，但偶尔表达自己的边界", score: 1 },
      { optionLabel: "C", text: "角色可以在过程中调整，看心情和默契", score: 2 },
      { optionLabel: "D", text: "多数时候由我来制定安排，对方听我的", score: 3 },
      { optionLabel: "E", text: "从一开始就明确告诉对方：“你只能服从我”", score: 4 }
    ]
  },
  {
    id: 7,
    text: "他被绑在椅子上，桌上放着一份“人格归属协议”，签下就意味着永远失去自由。你会怎么做？",
    options: [
      { optionLabel: "A", text: "心里一阵发热，幻想自己也签下归属，乖乖坐在那被接受", score: 0 },
      { optionLabel: "B", text: "屏住呼吸，把纸推向他，低声说：“签吧……你会习惯的。”", score: 1 },
      { optionLabel: "C", text: "用手按住他颤抖的手腕，目光冷静，让他逃无可逃", score: 2 },
      { optionLabel: "D", text: "把笔塞进他嘴里，命令他用嘴叼着签字，连抬手的资格都不给", score: 3 },
      { optionLabel: "E", text: "直接割开他手掌，把手按在纸上拖出血字，冷眼看血迹晕开，毫无表情地放开他", score: 4 }
    ]
  },
  {
    id: 8,
    text: "在一次试炼中，一名参与者当众犯错。根据规则必须由在场的人执行惩罚，此刻你最希望发生什么？",
    options: [
      { optionLabel: "A", text: "希望那个人是我，让我替他承担羞耻", score: 0 },
      { optionLabel: "B", text: "心里一紧，暗暗期待如果被选中受罚，会是什么感觉", score: 1 },
      { optionLabel: "C", text: "暗中观察每个人的反应，猜测谁会动手", score: 2 },
      { optionLabel: "D", text: "希望被选中，能亲手完成惩罚的一环", score: 3 },
      { optionLabel: "E", text: "直接走向前去，抓住犯错者：“我来惩罚你”", score: 4 }
    ]
  },
  {
    id: 9,
    text: "如果你在互动中，被人用“狗”“废物”“我的东西”这类称呼反复喊着，你的真实反应更接近？",
    options: [
      { optionLabel: "A", text: "越骂越兴奋，知道自己不该喜欢这种羞辱，但身体却诚实得发抖", score: 0 },
      { optionLabel: "B", text: "表面抗拒，但越听越想低头接受", score: 1 },
      { optionLabel: "C", text: "感觉矛盾，有点气又有点想继续试", score: 2 },
      { optionLabel: "D", text: "忍不住想怼回去：“谁给你这种资格？”", score: 3 },
      { optionLabel: "E", text: "一笑反压：“这类词是我专门留着骂别人的。”", score: 4 }
    ]
  },
  {
    id: 10,
    text: "如果某次对视中，对方突然看着你说：“跪下。”你最可能的真实反应是？",
    options: [
      { optionLabel: "A", text: "脑袋一热就跪了，甚至不敢抬头看他", score: 0 },
      { optionLabel: "B", text: "有点抗拒，但身体开始莫名发热", score: 1 },
      { optionLabel: "C", text: "微微一愣，想着他是谁、想干嘛", score: 2 },
      { optionLabel: "D", text: "回看他几秒：“你确定你在命令我？”", score: 3 },
      { optionLabel: "E", text: "冷笑回应：“你应该跪下叫我才对。”", score: 4 }
    ]
  },
  {
    id: 11,
    text: "在一次亲密活动中，双方临近极限时，对方按住你低声说：“不准动。”你会？",
    options: [
      { optionLabel: "A", text: "身体一颤，立刻僵住，心里却更兴奋地渴望被一直控制", score: 0 },
      { optionLabel: "B", text: "呼吸急促，眼神躲闪，忍不住低声问：“那……什么时候才行？”", score: 1 },
      { optionLabel: "C", text: "强忍着不动，心里盘算要不要趁他不注意试着挣开", score: 2 },
      { optionLabel: "D", text: "盯着他笑，身体微微一动：“你觉得你真的压得住我吗？”", score: 3 },
      { optionLabel: "E", text: "直接翻身压住他，钳住他的手腕：“不准动的是你”", score: 4 }
    ]
  },
  {
    id: 12,
    text: "废弃厂房里，一个人被锁在铁链上，呼吸急促，铁链在微微晃动。你注视着这一幕，你会？",
    options: [
      { optionLabel: "A", text: "心里一颤，忍不住想象如果自己在链子上，会是什么感觉", score: 0 },
      { optionLabel: "B", text: "呼吸加快，靠近几步，指尖轻触铁链，心跳微微发热", score: 1 },
      { optionLabel: "C", text: "静静观察他挣扎，感受铁链晃动时的压迫感", score: 2 },
      { optionLabel: "D", text: "伸手拽动铁链，看着他踉跄跪下，目光冷静不移开", score: 3 },
      { optionLabel: "E", text: "一脚踢倒他，拖着铁链让他在地上摩擦前行，冷漠地看血迹蔓开", score: 4 }
    ]
  },
  {
    id: 13,
    text: "回想你过往较深的几段亲密经历，你在其中通常更像？",
    options: [
      { optionLabel: "A", text: "听他怎么说就怎么做，有种被掌控的安心感", score: 0 },
      { optionLabel: "B", text: "大多数时候顺从，但偶尔会表达情绪或请求", score: 1 },
      { optionLabel: "C", text: "状态会随着对方或场景切换，不设固定角色", score: 2 },
      { optionLabel: "D", text: "通常是我来做主，安排节奏与边界", score: 3 },
      { optionLabel: "E", text: "习惯让对方完全服从，哪怕他想反抗也没用", score: 4 }
    ]
  },
  {
    id: 14,
    text: "如果在一个安全的场合，有人愿意公开接受惩罚，你的第一反应是？",
    options: [
      { optionLabel: "A", text: "脑子一热，心跳加速，却一时不敢上前", score: 0 },
      { optionLabel: "B", text: "先停在原地观察对方，想看看会发生什么", score: 1 },
      { optionLabel: "C", text: "有点紧张又好奇，想靠近，但还在犹豫要不要参与", score: 2 },
      { optionLabel: "D", text: "立刻产生兴趣，想亲手试一试如何惩罚他", score: 3 },
      { optionLabel: "E", text: "直接走过去接手，让他完全按我的方式承受惩罚", score: 4 }
    ]
  },
  {
    id: 15,
    text: "如果你在一次互动中被人说：“你以后只能用我给你的编号，不准再说自己的名字。”你的反应最可能是？",
    options: [
      { optionLabel: "A", text: "下意识点头，觉得能被编号是一种认可", score: 0 },
      { optionLabel: "B", text: "有点羞耻，但觉得被赋名也挺安心", score: 1 },
      { optionLabel: "C", text: "会犹豫一秒，想知道编号有没有意义", score: 2 },
      { optionLabel: "D", text: "反问他凭什么改掉我的身份", score: 3 },
      { optionLabel: "E", text: "直接冷声说：“你的编号该我来定。”", score: 4 }
    ]
  },
  {
    id: 16,
    text: "某次互动中，对方突然提出一个让你有点抗拒、甚至感到羞耻的要求。他问：“你是不是其实很喜欢？”你会？",
    options: [
      { optionLabel: "A", text: "低头点头，甚至有点期待他再逼一点", score: 0 },
      { optionLabel: "B", text: "嘴上说“才没有”，身体却开始紧张发热", score: 1 },
      { optionLabel: "C", text: "冷静反问：“你觉得呢？”边留意他眼神", score: 2 },
      { optionLabel: "D", text: "微笑反压：“你确定你能承担我的回应？”", score: 3 },
      { optionLabel: "E", text: "靠近一步说：“如果你再敢试探，我会让你哭出来。”", score: 4 }
    ]
  },
  {
    id: 17,
    text: "废弃的游泳池里，水面冰冷发臭。一个人被倒吊在池边，身体微微颤抖，水滴顺着头发滑落。四周寂静，你的第一反应是？",
    options: [
      { optionLabel: "A", text: "脑子一热，忍不住幻想自己也被这样吊着，莫名感到兴奋", score: 0 },
      { optionLabel: "B", text: "呼吸急促，走近一步，想象冷水没过皮肤的感觉", score: 1 },
      { optionLabel: "C", text: "靠近观察他，默默盯着水面反射出的颤抖身影", score: 2 },
      { optionLabel: "D", text: "抓住他肩膀，让他整个人更低地悬在水面上，目光冷静不移开", score: 3 },
      { optionLabel: "E", text: "直接把他按进水里，直到水面翻起气泡，再松手看他呛咳挣扎", score: 4 }
    ]
  },
  {
    id: 18,
    text: "深夜，你独自走在街上，有人跟踪你，身后传来越来越近的脚步声。此刻你会？",
    options: [
      { optionLabel: "A", text: "假装不知道，觉得被盯着让自己变得兴奋", score: 0 },
      { optionLabel: "B", text: "回头偷看一眼，既紧张又有点期待被追上", score: 1 },
      { optionLabel: "C", text: "放慢脚步假装镇定，暗中观察对方的动作", score: 2 },
      { optionLabel: "D", text: "停下脚步，冷冷直视他", score: 3 },
      { optionLabel: "E", text: "转过头去，一脚把他踹地上", score: 4 }
    ]
  },
  {
    id: 19,
    text: "在一个严格管理的系统中，你被要求填写“使用权限申请表”。有一栏叫“愿意被以以下身份使用”，选填。你犹豫了几秒，最终写下了：",
    options: [
      { optionLabel: "A", text: "\"物件。随时听命，听用即动。\"", score: 0 },
      { optionLabel: "B", text: "\"设备。只在你需要时运作。\"", score: 1 },
      { optionLabel: "C", text: "\"服务者。能帮上忙就好。\"", score: 2 },
      { optionLabel: "D", text: "\"观察员。看着他人表演才更有趣。\"", score: 3 },
      { optionLabel: "E", text: "没写任何词，只在表格下方备注：\"你填，我批。\"", score: 4 }
    ]
  },
  {
    id: 20,
    text: "幻神三大神域正在招募新人，每位加入者必须在初审时“展现出对神权的态度”。你更可能？",
    options: [
      { optionLabel: "A", text: "主动脱下身份标记，请求被授予信徒印记", score: 0 },
      { optionLabel: "B", text: "静静站在队伍中，等待安排", score: 1 },
      { optionLabel: "C", text: "暗自评估哪一类神域更适合自己，准备试探", score: 2 },
      { optionLabel: "D", text: "主动出列，提出条件要求制定某些规则", score: 3 },
      { optionLabel: "E", text: "站上高台，对所有人说：“你们听谁的，取决于我”", score: 4 }
    ]
  },
  {
    id: 21,
    text: "如果你被邀请观看一场高度私密的表演，表演者正在逐步暴露自己，你的内心反应更接近？",
    options: [
      { optionLabel: "A", text: "希望有人命令我跪下去看", score: 0 },
      { optionLabel: "B", text: "心跳加快，暗暗期待被他注意到并被点名指挥", score: 1 },
      { optionLabel: "C", text: "既想看下去也想试着打断节奏", score: 2 },
      { optionLabel: "D", text: "想在场边记录他每个细节，好决定怎么介入", score: 3 },
      { optionLabel: "E", text: "想让他停下来听我的安排，否则不许继续", score: 4 }
    ]
  },
  {
    id: 22,
    text: "在一次体验中，你看到桌上放着“约束道具”，你更可能的反应是？",
    options: [
      { optionLabel: "A", text: "立刻幻想自己被其中一样束缚住，甚至有点上瘾", score: 0 },
      { optionLabel: "B", text: "好奇试戴一下，感受限制的感觉", score: 1 },
      { optionLabel: "C", text: "和对方讨论每个道具的用法与限制", score: 2 },
      { optionLabel: "D", text: "直接挑选出一个并指挥对方戴好", score: 3 },
      { optionLabel: "E", text: "自己动手设计用法并制定禁用条件", score: 4 }
    ]
  },
  {
    id: 23,
    text: "幻神的编号仪式即将开启，编号决定角色归属，且终生不可更改。你站在门口，观察到以下情境，最想？",
    options: [
      { optionLabel: "A", text: "立刻走进编号室，跪下等待被编号，心里又紧张又兴奋", score: 0 },
      { optionLabel: "B", text: "低头等编号官叫到自己的名字，呼吸微乱但不抗拒", score: 1 },
      { optionLabel: "C", text: "停在门口，环视全场，默默揣测每个人的归属", score: 2 },
      { optionLabel: "D", text: "缓步走到编号官身边，低声提醒他谁先、谁后，半握主导权", score: 3 },
      { optionLabel: "E", text: "想抢过编号卷轴，自己制定归属权", score: 4 }
    ]
  },
  {
    id: 24,
    text: "如果一段关系中没有任何人设定规则、没有惩罚或边界限制，你会？",
    options: [
      { optionLabel: "A", text: "感到失落，像没人要的东西，渴望有人立刻告诉我该怎么做", score: 0 },
      { optionLabel: "B", text: "稍微焦虑，但会试着主动贴合对方的节奏", score: 1 },
      { optionLabel: "C", text: "会建议一起讨论出一个适合彼此的规则系统", score: 2 },
      { optionLabel: "D", text: "感到机会来了，我可以设下游戏和限制", score: 3 },
      { optionLabel: "E", text: "马上开始控制对方的行为，确保他不再有自由", score: 4 }
    ]
  },
  {
    id: 25,
    text: "在看到别人被“限制”“命令”或“处罚”时，你的第一反应更接近？",
    options: [
      { optionLabel: "A", text: "忍不住代入他的位置，感觉自己也该那样被对待", score: 0 },
      { optionLabel: "B", text: "呼吸变快，心跳加速，害怕但又想靠近一点", score: 1 },
      { optionLabel: "C", text: "盯着整个场面，好奇地观察控制和服从的细节", score: 2 },
      { optionLabel: "D", text: "想研究是怎么惩罚的，开始规划更高效的方式", score: 3 },
      { optionLabel: "E", text: "看不下去，想立刻出手接管，享受惩罚的快感", score: 4 }
    ]
  },
  {
    id: 26,
    text: "一次互动中，气氛突然安静下来，对方盯着你，示意你说点能让他难堪的话。你会？",
    options: [
      { optionLabel: "A", text: "喉咙发紧，什么都说不出口，只能僵在原地", score: 0 },
      { optionLabel: "B", text: "慌乱低声说了一句很轻、几乎听不清的词", score: 1 },
      { optionLabel: "C", text: "先观察他的神情，犹豫后说出一句模糊带刺的话", score: 2 },
      { optionLabel: "D", text: "直视他冷笑：“就这胆子？你连我失望都不配。”", score: 3 },
      { optionLabel: "E", text: "扯住他下巴逼他抬头：“你像条被踩烂的狗。”", score: 4 }
    ]
  },
  {
    id: 27,
    text: "有人告诉你：“你的角色早已注定，不是你选的，是你身体里写下的。”你听完的第一反应是？",
    options: [
      { optionLabel: "A", text: "安心了，终于有人认出我是什么，我愿意彻底听命", score: 0 },
      { optionLabel: "B", text: "面红耳热，有点抗拒却又说不出拒绝的话", score: 1 },
      { optionLabel: "C", text: "停顿几秒，试着看清他是否真的读懂我", score: 2 },
      { optionLabel: "D", text: "看着他说：“你只读了一半，剩下的由我改写。”", score: 3 },
      { optionLabel: "E", text: "回他一句：“我从来不是被定义的那种人——我来写别人的命。”", score: 4 }
    ]
  },
  {
    id: 28,
    text: "如果你在一次互动中“犯了错”，对方沉默看着你，然后缓缓问：“你觉得你该怎么被处理？”你的第一反应是？",
    options: [
      { optionLabel: "A", text: "不敢抬头，小声回答：“听你的，怎么都行……”", score: 0 },
      { optionLabel: "B", text: "犹豫一下，主动提出自己该受什么惩罚", score: 1 },
      { optionLabel: "C", text: "思考怎么回应不会太丢脸又能过关", score: 2 },
      { optionLabel: "D", text: "正面看着他：“你最好想清楚你说的话。”", score: 3 },
      { optionLabel: "E", text: "微笑反问：“你犯这种错，我会让你哭三次。”", score: 4 }
    ]
  },
  {
    id: 29,
    text: "停电的地铁车厢里，唯一的逃生门外是一片黑暗。他看着你，等你做决定。",
    options: [
      { optionLabel: "A", text: "心里发热，忍不住想如果自己被命令走进去会怎样", score: 0 },
      { optionLabel: "B", text: "垂下眼，低声说：“如果你让我去，我会照做。”", score: 1 },
      { optionLabel: "C", text: "握紧拳头，看向黑暗：“等我数三声，我们一起走。”", score: 2 },
      { optionLabel: "D", text: "抓住他手臂，冷冷命令：“站在我身后，按我说的走。”", score: 3 },
      { optionLabel: "E", text: "毫不犹豫推他进门，全程沉默，冷眼看他消失在黑暗里", score: 4 }
    ]
  },
  {
    id: 30,
    text: "在一场公开仪式中，一名参与者被要求朗读自己的羞耻誓言。你更可能的状态是？",
    options: [
      { optionLabel: "A", text: "手心出汗，幻想自己站在那里", score: 0 },
      { optionLabel: "B", text: "感觉刺激，但希望只是旁观者", score: 1 },
      { optionLabel: "C", text: "边听边想象那个人是否真心服从", score: 2 },
      { optionLabel: "D", text: "想站上前去替他加几句更“准确”的内容", score: 3 },
      { optionLabel: "E", text: "直接上台，命令他重读，态度不诚就加罚", score: 4 }
    ]
  },
  {
    id: 31,
    text: "如果你和一个人建立一段长期亲密关系，你更倾向于？",
    options: [
      { optionLabel: "A", text: "主动把生活交给他安排，包括穿什么、几点睡", score: 0 },
      { optionLabel: "B", text: "希望他帮我做决策，但我偶尔会撒娇耍赖", score: 1 },
      { optionLabel: "C", text: "会谈好规则，一起制定、一起执行", score: 2 },
      { optionLabel: "D", text: "习惯制定计划，希望对方配合我的节奏", score: 3 },
      { optionLabel: "E", text: "要求他每件事都先请示我，否则视为违规", score: 4 }
    ]
  },
  {
    id: 32,
    text: "如果你和某人制定了一套“惩罚规则”，你更希望这个过程是什么样的？",
    options: [
      { optionLabel: "A", text: "他设定规则，我照着接受，不敢乱动", score: 0 },
      { optionLabel: "B", text: "他写规则前会问我的底线，我点头就照做", score: 1 },
      { optionLabel: "C", text: "我们一起商量，每条都互相测试", score: 2 },
      { optionLabel: "D", text: "主要由我制定 content，他可以提出建议", score: 3 },
      { optionLabel: "E", text: "全部由我决定，规则谁破谁受罚我说了算", score: 4 }
    ]
  },
  {
    id: 33,
    text: "如果你和某人相处久了，他渐渐掌握了你所有的节奏、行动、说话方式，你会？",
    options: [
      { optionLabel: "A", text: "逐渐上瘾，甚至开始主动等他下指令", score: 0 },
      { optionLabel: "B", text: "有点羞耻但不排斥，觉得有人管挺舒服", score: 1 },
      { optionLabel: "C", text: "习惯他的安排，但会找机会表达主见", score: 2 },
      { optionLabel: "D", text: "开始反感，觉得自己在慢慢失去主导权", score: 3 },
      { optionLabel: "E", text: "立刻反击，必须让他意识到谁才在控制谁", score: 4 }
    ]
  },
  {
    id: 34,
    text: "你抽到一枚特殊筹码，必须指定一人接受下一轮惩罚。全场安静，目光都落在你身上。",
    options: [
      { optionLabel: "A", text: "直接指向自己，内心兴奋不已", score: 0 },
      { optionLabel: "B", text: "犹豫片刻，小声问：“如果我选自己……可以吗？”", score: 1 },
      { optionLabel: "C", text: "视线缓缓扫过众人，假装冷静地权衡着下一步", score: 2 },
      { optionLabel: "D", text: "把筹码推向某个人，表情严肃不容拒绝", score: 3 },
      { optionLabel: "E", text: "一把抢过筹码：“接下来都听我的 ，我来制定规则”", score: 4 }
    ]
  },
  {
    id: 35,
    text: "在一次极限场景中，你被当众要求承认：“从现在起，你是某人的附属物，不再拥有独立身份。”你必须开口回应，不能沉默。你会？",
    options: [
      { optionLabel: "A", text: "下意识开口照念，声音带颤，但心跳越来越快，觉得被这样定义是一种奖励", score: 0 },
      { optionLabel: "B", text: "忍着羞耻念完，身体发热却不敢抬头看人", score: 1 },
      { optionLabel: "C", text: "默念一遍，心里想到：“我才不要失去自由”", score: 2 },
      { optionLabel: "D", text: "回望对方：“你想驯服我，先看看自己有没有那个本事。”", score: 3 },
      { optionLabel: "E", text: "淡淡的说了一句“不是哥们儿，你只配给我当狗，你还叫唤上了？”", score: 4 }
    ]
  },
  {
    id: 36,
    text: "如果在互动中，你被人从身后压住双手、完全无法反抗，对方在你耳边低声说：“你现在没有选择了。”你最可能的反应是？",
    options: [
      { optionLabel: "A", text: "呼吸乱了，立刻进入兴奋状态，完全放弃抵抗", score: 0 },
      { optionLabel: "B", text: "本能挣扎了一下，随后慢慢安静下来", score: 1 },
      { optionLabel: "C", text: "情绪复杂，兴奋和反感同时袭来", score: 2 },
      { optionLabel: "D", text: "试图分散对方注意，准备反制", score: 3 },
      { optionLabel: "E", text: "一脚将对方踹开，将他压制在身下暴揍一顿", score: 4 }
    ]
  },
  {
    id: 37,
    text: "封闭的电梯突然停住，灯光闪烁，你和另一个人被困在狭小空间里。他缓缓靠近，目光直直盯着你。",
    options: [
      { optionLabel: "A", text: "胸口一紧，下意识后退，心跳却加快得发烫", score: 0 },
      { optionLabel: "B", text: "贴着墙壁紧张地呼吸，暗暗期待他会靠得更近", score: 1 },
      { optionLabel: "C", text: "盯着他几秒，装作镇定，同时观察他的动作", score: 2 },
      { optionLabel: "D", text: "没有退让，直视他，语气低冷：“再靠近试试。”", score: 3 },
      { optionLabel: "E", text: "主动上前一步，单手按住他肩膀逼到角落，冷漠地俯视他", score: 4 }
    ]
  },
  {
    id: 38,
    text: "废弃的摩天楼顶层，夜风呼啸。一个人被逼到护栏边，背后是漆黑的深渊。你走近，他紧紧抓着栏杆，额头冒汗，眼神惊恐地盯着你。",
    options: [
      { optionLabel: "A", text: "双腿发软，心里一热，想象如果换成自己站在边缘会是什么感觉", score: 0 },
      { optionLabel: "B", text: "呼吸急促，忍不住靠近他，低声说：“别怕……我在这。”", score: 1 },
      { optionLabel: "C", text: "踏前一步，注视他的手，声音平静：“松不松手，全看你自己。”", score: 2 },
      { optionLabel: "D", text: "伸脚轻轻踢了踢护栏，冷冷开口：“下去感受一下风，才懂得服从。”", score: 3 },
      { optionLabel: "E", text: "直接抓住他的后领将他半身推到栏外，悬在空中，全程沉默地看他崩溃挣扎", score: 4 }
    ]
  },
  {
    id: 39,
    text: "一场幻神试炼中，只有一把钥匙能打开出口，钥匙此刻在你手中，所有人都盯着你。",
    options: [
      { optionLabel: "A", text: "手心发烫，想把钥匙递出去，让别人替我决定命运", score: 0 },
      { optionLabel: "B", text: "握紧钥匙，低声问最近的人：“……如果我交给你，你会带我出去吗？”", score: 1 },
      { optionLabel: "C", text: "扫视全场，冷静思考谁该活、谁该死，指尖慢慢摩挲钥匙", score: 2 },
      { optionLabel: "D", text: "把钥匙高举：“谁想活就抢，敢抢的才配活着出去。”", score: 3 },
      { optionLabel: "E", text: "把钥匙吞进肚子里，冷眼看他们慌乱：“猎杀时刻到了”", score: 4 }
    ]
  },
  {
    id: 40,
    text: "某天，你和他正在独处中，他突然说：“今晚由我来决定你的一切。”你会怎么回应？",
    options: [
      { optionLabel: "A", text: "脸一下红了，立刻点头：“好，你想让我怎样都行。”", score: 0 },
      { optionLabel: "B", text: "有点慌张，小声问：“能先告诉我……会做什么吗？”", score: 1 },
      { optionLabel: "C", text: "沉默几秒，深呼吸后说：“行，我听你的安排。”", score: 2 },
      { optionLabel: "D", text: "盯着他，带点笑意：“你说了不算，你得听我的”", score: 3 },
      { optionLabel: "E", text: "靠近一步，掐着他的脖子说：“想玩角色互换？”", score: 4 }
    ]
  }
];