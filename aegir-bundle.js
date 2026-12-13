(function () {
'use strict';


// --- src/data.mjs ---
// Auto-generated from《卫戍协议·规程》V3_1_1 (patch 1.0.1) structured data
const GAME_DATA = {"meta":{"id":"V3_1_1","name":"卫戍协议·规程","sequence":"序列Ⅰ","patch":"1.0.1","date":"2026-12-02","wikiRevision":455679},"bonds":[{"id":"yanShip","name":"炎","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"【炎】干员攻击力提升（受层数影响）\n<在场6名不同【炎】干员>战斗开始时，【炎】干员每次攻击时造成攻击力一定比例的随机元素损伤；全场敌人元素损伤恢复速度提升（受层数影响）","effects":[{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_yan","atk_base":0.23,"atk_per_stack":0.009,"ex_atk_scale_base":0.2,"ex_atk_scale_per_stack":0.0,"ex_atk_scale_max":10.0,"power_bond_char_cnt":6.0}},{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_yan[enemy]","power_bond_char_cnt":6.0,"ep_break_recover_speed_base":0.8,"ep_break_recover_speed_per_stack":0.015,"ep_break_recover_speed_max":30.0}}]},{"id":"sargonShip","name":"萨尔贡","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"【萨尔贡】干员开启技能时，所有【萨尔贡】干员攻击速度提升（有上限），持续一定时间（受层数影响）\n<在场6名不同【萨尔贡】干员>【萨尔贡】干员每次开启技能时，将在攻击范围内制造一个流沙地面。位于流沙地面上的敌人受到一定的迟钝效果（受层数影响），每5秒造成一次法术伤害（受层数影响）并束缚1秒；【萨尔贡】干员技能持续期间，攻击范围内的流沙地面使敌人的迟钝效果变为2倍，每秒受到一定法术伤害（受层数影响）","effects":[{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_sargon","base_time":5.0,"time_per_stack":0.22,"max_buff_stack_cnt":25.0,"base_attack_speed":12.0}},{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_sargon_power","power_bond_char_cnt":6.0}},{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_sargon_power[tile_listener]","power_bond_char_cnt":6.0,"act3autochess_bond_eff_sargon_power[tile_buff][slow].slow_base":0.2,"act3autochess_bond_eff_sargon_power[tile_buff][slow].slow_per_stack":0.00025,"act3autochess_bond_eff_sargon_power[tile_buff][slow].slow_max":0.6,"act3autochess_bond_eff_sargon_power[tile_buff][mag_damage].unmovable_duration":1.0,"act3autochess_bond_eff_sargon_power[tile_buff][mag_damage].magic_damage_base":5000.0,"act3autochess_bond_eff_sargon_power[tile_buff][mag_damage].magic_damage_per_stack":25.0,"act3autochess_bond_eff_sargon_power[tile_buff][mag_damage].magic_damage_max":100000.0,"act3autochess_bond_eff_sargon_power[tile_buff][mag_damage].interval":5.0,"act3autochess_bond_eff_sargon_power[tile_buff][mag_damage].first_trigger_interval":5.0,"act3autochess_bond_eff_sargon_power[tile_buff][mag_damage_2].magic_damage_base":1200.0,"act3autochess_bond_eff_sargon_power[tile_buff][mag_damage_2].magic_damage_per_stack":8.0,"act3autochess_bond_eff_sargon_power[tile_buff][mag_damage_2].magic_damage_max":100000.0}}]},{"id":"victoriaShip","name":"维多利亚","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"携带装备的【维多利亚】干员造成的伤害提升（受层数影响）\n<每叠加25层>获得1件带有随机效果的维式重锤\n<在场6名不同【维多利亚】干员>【维多利亚】干员每携带1件装备攻击力提升，携带进阶装备时额外提升","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_victoria","damage_scale_per_stack":0.008,"base_damage_scale":1.25,"power_bond_char_cnt":6.0,"atk_normal_equip":0.4,"atk_golden_equip":0.4}},{"key":"bond_layer_added_reward_equip","params":{"layer":25.0,"count":1.0,"pool":"pool_equip_vict"}}]},{"id":"kjeragShip","name":"谢拉格","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"【谢拉格】干员造成的伤害提升，对寒冷、冻结敌人获得额外提升（受层数影响）\n<每叠加100层>获得1件谢拉格不融冰\n<在场6名不同【谢拉格】干员>战场上每25秒吹过一阵寒风使场上的敌人寒冷一定时间（受层数影响）","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_kjerag","base_damage_scale":1.25,"base_ex_damage_scale":1.35,"ex_damage_scale_per_stack":0.01,"power_bond_char_cnt":6.0,"bond_eff_kjerag[storm].interval":25.0,"bond_eff_kjerag[storm].base_time":20.0,"bond_eff_kjerag[storm].time_per_stack":0.1}},{"key":"bond_layer_added_reward_equip","params":{"layer":100.0,"count":1.0,"pool":"pool_equip_kjeragbond2"}}]},{"id":"egirShip","name":"阿戈尔","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"【阿戈尔】干员生命值提升（受层数影响）\n战斗开始时，【阿戈尔】干员会依次吞噬身前一格干员对其造成5000点物理伤害并获得其基础攻击力和阻挡数，并叠加等于被吞噬者等阶的盟约层数（【阿戈尔】之间优先对更靠左和靠上的干员发起吞噬）\n<在场6名不同【阿戈尔】干员>前3名【阿戈尔】干员首次被击倒时立刻复活","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_egir","base_max_hp":0.35,"max_hp_per_stack":0.01,"bond_type":"bond_by_id","bond_id":"egirShip","bond_add_type":"by_charlevel","damage_value":5000.0,"power_bond_char_cnt":6.0,"max_free_respawn_cnt":3.0}}]},{"id":"siracusaShip","name":"叙拉古","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"【叙拉古】干员部署后攻击速度提升，持续一定时间（受层数影响）\n<在场6名不同【叙拉古】干员>【叙拉古】干员部署后进入等时长的隐匿状态，【叙拉古】干员隐匿状态下和脱离隐匿10秒内对敌人攻击时有3%的概率造成一定真实伤害（受层数影响）并恐惧3秒","effects":[{"key":"env_gbuff_new","params":{"key":"act2autochess_bond_eff_siracusa","base_duration":32.0,"duration_per_stack":0.4,"base_attack_speed":25.0,"attack_speed_per_stack":0.8,"power_bond_char_cnt":6.0,"ex_bond_char_cnt":6.0,"end_duration":10.0,"prob":0.03,"base_damage":5000.0,"damage_per_stack":50.0,"fear":3.0}}]},{"id":"kazimierzShip","name":"卡西米尔","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"每次有干员部署时，【卡西米尔】干员攻击力提升持续至战斗结束（上限受层数影响）\n<在场6名不同【卡西米尔】干员>【卡西米尔】地面干员被击倒时离场，并召唤整备区最右侧的【卡西米尔】干员上场（不改变当前盟约的激活状态）；【卡西米尔】干员开启技能或部署后30秒内攻击时附带攻击力55%的真实伤害","effects":[{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_kazimierz","atk_when_born":0.2,"base_max_atk_when_born":0.5,"max_atk_when_born_per_stack":0.01,"power_bond_char_cnt":6.0,"ex_damage_duration":30.0,"ex_atk_scale_base":0.55,"ex_atk_scale_per_stack":0.0,"ex_atk_scale_max":20.0}}]},{"id":"ursusShip","name":"乌萨斯","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"【乌萨斯】干员攻击力和生命值提升（受层数影响），【乌萨斯】干员击倒其他单位时为【乌萨斯】叠加2层临时层数\n<在场6名不同【乌萨斯】干员>【乌萨斯】干员所受伤害的一定比例（受层数影响）转化为持续10秒的生命流失，当伤害来源被击倒时不再流失生命；阻挡敌人期间，敌人每秒受到该干员攻击力一定比例的法术伤害（受层数影响）；【乌萨斯】干员击倒其他单位时叠加的临时层数提升至4层","effects":[{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_ursus","atk_base":0.35,"atk_per_stack":0.0075,"hp_base":0.1,"hp_per_stack":0.003,"power_bond_char_cnt":6.0,"temp_bond_stack_cnt":2.0,"temp_bond_stack_cnt[power]":4.0,"atk_scale_per_stack":0.0025,"atk_scale_base":0.5,"damage_one_minus_base":0.15,"damage_one_minus_per_stack":0.0005,"damage_one_minus_max":1.0,"bleed_duration":10.0}}]},{"id":"iberiaShip","name":"伊比利亚","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"【伊比利亚】干员或炼金单元每次造成伤害时，使目标每秒受到该单位攻击力一定比例的持续法术伤害（受层数影响），至多叠加10次，持续10秒\n<在场6名不同【伊比利亚】干员>【伊比利亚】干员或炼金单元造成伤害时附带的持续法术伤害提升至2倍，并使目标移动速度-4%（至多-80%），持续10秒；【伊比利亚】干员或炼金单元每次造成伤害时，有一定概率使该次伤害弹射至周围一定范围内的敌人，造成300%攻击力的法术伤害","effects":[{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_iberia[enemy]","dot_duration":10.0,"dot_atk_scale_base":0.11,"dot_atk_scale_per_stack":0.0006,"power_bond_char_cnt":6.0,"prob_base":0.2,"prob_per_stack":0.0,"act3autochess_bond_eff_iberia[enemy][speed].speed_duration":10.0,"act3autochess_bond_eff_iberia[enemy][speed].move_speed":-0.04,"act3autochess_bond_eff_iberia[enemy][speed].max_stack_cnt":20.0,"range_radius":1.7,"atk_scale":3.0}}]},{"id":"lethaniaShip","name":"莱塔尼亚","category":"core","minimum":3,"condition":"BOARD","stackable":true,"thresholds":[3,6],"description":"【莱塔尼亚】干员和召唤物攻击力提升（受层数影响），场上敌方单位被击倒时在附近召唤“一个小节”（场上最多存在10个）\n<在场6名不同【莱塔尼亚】干员>召唤“一个小节”时有一定概率（受层数影响）改为召唤“一个乐部”，在场时使【莱塔尼亚】干员攻击速度提升，场上【莱塔尼亚】召唤物上限提升至20个；场上我方干员被击倒时会额外召唤“一个小节”","effects":[{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_lethania","atk_per_stack":0.01,"atk_base":0.3,"power_bond_char_cnt":6.0,"summon_cnt_max_1":10.0,"summon_cnt_max_2":20.0,"summon_prob_base":1.0,"summon_prob_per_stack":0.0,"summon_prob_max":1.0,"big_prob_base":0.3,"big_prob_per_stack":0.001,"big_prob_max":1.0}},{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_lethania[enemy]","act3autochess_bond_eff_lethania[enemy].atk_per_stack":0.01,"act3autochess_bond_eff_lethania[enemy].atk_base":0.3,"act3autochess_bond_eff_lethania[enemy].power_bond_char_cnt":6.0,"act3autochess_bond_eff_lethania[enemy].summon_cnt_max_1":10.0,"act3autochess_bond_eff_lethania[enemy].summon_cnt_max_2":20.0,"act3autochess_bond_eff_lethania[enemy].summon_prob_base":1.0,"act3autochess_bond_eff_lethania[enemy].summon_prob_per_stack":0.0,"act3autochess_bond_eff_lethania[enemy].summon_prob_max":1.0,"act3autochess_bond_eff_lethania[enemy].big_prob_base":0.3,"act3autochess_bond_eff_lethania[enemy].big_prob_per_stack":0.001,"act3autochess_bond_eff_lethania[enemy].big_prob_max":1.0}}]},{"id":"preciShip","name":"精准","category":"additional","minimum":2,"condition":"BOARD","stackable":true,"thresholds":[2,3],"description":"【精准】干员攻击力提升（受层数影响）\n<在场3名不同【精准】干员>生效范围变为【精准】干员和所有远程干员，且攻击无视一定的防御力和法术抗性","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_preci","base_atk":0.1,"atk_per_stack":0.012,"power_def_penetrate":0.3,"power_magic_resist_penetrate":0.3,"power_bond_char_cnt":3.0}}]},{"id":"swiftShip","name":"迅捷","category":"additional","minimum":2,"condition":"BOARD","stackable":true,"thresholds":[0,40],"description":"【迅捷】干员技能结束时有概率（受层数影响）立刻回复12点技力\n<达到40层>所有干员技能结束时有等概率额外回复15点技力","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_swift","base_prob":0.2,"prob_per_stack":0.0035,"power_bond_stack_cnt":40.0,"normal_sp":12.0,"power_sp":15.0}}]},{"id":"skillfulShip","name":"灵巧","category":"additional","minimum":2,"condition":"BOARD","stackable":true,"thresholds":[0,40],"description":"【灵巧】干员及周围4格干员攻击速度提升（受层数影响）\n<达到40层>生效范围变为【灵巧】干员周围8格","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_skillful","base_attack_speed":10.0,"attack_speed_per_stack":1.0,"power_bond_stack_cnt":40.0}}]},{"id":"steadShip","name":"坚守","category":"additional","minimum":2,"condition":"BOARD","stackable":true,"thresholds":[2,3],"description":"所有干员生命值提升（受层数影响）\n<在场3名不同【坚守】干员>场上非【坚守】干员受到伤害时，所受伤害的40%由所有【坚守】干员平均承担。【坚守】干员受到伤害时，伤害来源将受到一定法术伤害（受层数影响，每0.2秒至多触发1次）和持续5秒的40%脆弱效果","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_stead","base_max_hp":0.25,"max_hp_per_stack":0.012,"damage_resistance":0.4,"power_bond_char_cnt":3.0,"cd_duration":0.2,"weak[limit]":5.0,"damage_scale":1.4,"base_damage_value":850.0,"damage_value_per_stack":10.0}}]},{"id":"deputShip","name":"助力","category":"additional","minimum":2,"condition":"BOARD","stackable":true,"thresholds":[2,3],"description":"所有干员防御力提升（受层数影响），再部署时间减少\n休整期结束时，使当前所有已激活盟约层数+2\n<在场3名不同【助力】干员>改为层数+4","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_deput","base_def":0.15,"def_per_stack":0.012,"respawn_time":-0.3}},{"key":"bond_activated_add_layer","params":{"layer":2.0,"count":3.0,"bond":"deputShip","more_layer":4.0}}]},{"id":"visiShip","name":"远见","category":"additional","minimum":2,"condition":"BOARD_AND_DECK","stackable":true,"thresholds":[80,150],"description":"<每叠加10层>获得一次2资金\n<首次达到80层>所有【远见】干员购买价格永久-1资金\n<首次达到150层>所有【远见】干员购买价格额外永久-1资金\n（整备区的【远见】干员也可用于激活盟约）","effects":[{"key":"bond_layer_gain_coin","params":{"layer":10.0,"count":2.0}},{"key":"bond_goods_disc_tier2","params":{"layer_list":"80,150","bond":"visiShip","discount":1.0}}]},{"id":"miraShip","name":"奇迹","category":"additional","minimum":2,"condition":"BOARD_AND_DECK","stackable":true,"thresholds":[0,100],"description":"刷新调度中心时，有概率使下次刷新不消耗资金（受层数影响）\n<首次达到100层>调度中心刷新时至少出现一名等同于当前调度中心等级的干员\n（整备区的【奇迹】干员也可用于激活盟约）","effects":[{"key":"bond_refresh_shop_next_free","params":{"probk":0.25,"prob":0.0025,"baseprob":0.18}},{"key":"bond_layer_shop_same_tier","params":{"layer":100.0}}]},{"id":"investShip","name":"投资人","category":"additional","minimum":3,"condition":"BOARD_AND_DECK","stackable":true,"thresholds":[0,100],"description":"干员的“获得时”类特质每次触发2次\n<达到100层>“获得时”类特质每次触发3次\n（整备区的【投资人】干员也可用于激活盟约）","effects":[{"key":"bond_layer_char_garrison_bonus","params":{"layer":0.0,"event":"SERVER_GAIN","count":2.0}},{"key":"bond_layer_char_garrison_bonus","params":{"layer":100.0,"event":"SERVER_GAIN","count":3.0}}]},{"id":"raidShip","name":"突袭","category":"additional","minimum":2,"condition":"BOARD","stackable":true,"thresholds":[0,50],"description":"【突袭】干员10秒内未进行攻击或技能就绪时，若范围内没有敌人，则保留技力立即再部署至一名地面敌人周围，期间攻击力和生命值提升（受层数影响）\n<达到50层>所有干员攻击速度+50","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_raid","base_attack_speed":0.0,"attack_speed_per_stack":0.0,"base_atk":0.25,"atk_per_stack":0.01,"base_max_hp":0.25,"max_hp_per_stack":0.01,"power_bond_stack_cnt":50.0,"power_attack_speed":50.0,"no_attack_duration":10.0}}]},{"id":"indomShip","name":"不屈","category":"additional","minimum":2,"condition":"BOARD","stackable":true,"thresholds":[2,3],"description":"地面干员被击倒时，有概率立即重新部署（受层数影响）\n<在场3名不同【不屈】干员>地面干员被击倒时使场上所有干员技力+5","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_indom","base_prob":0.18,"prob_per_stack":0.004,"power_bond_stack_cnt":0.0,"sp":5.0,"power_bond_char_cnt":3.0}}]},{"id":"maniShip","name":"调和","category":"special","minimum":1,"condition":"BOARD","stackable":false,"thresholds":[],"description":"激活时使场上核心盟约的激活人数+1，【调和】干员享受已激活的核心盟约的效果","effects":[{"key":"other_bond_add_trigger_cnt","params":{"count":1.0}}]},{"id":"emptyShip","name":"协防干员","category":"special","minimum":2,"condition":"BOARD","stackable":false,"thresholds":[],"description":"所有干员受到的物理和法术伤害-20%，【协防干员】伤害提升至120%，精锐【协防干员】造成伤害提升至140%","effects":[{"key":"env_gbuff_new","params":{"key":"act1autochess_bond_eff_assis","damage_resistance":0.2,"damage_scale_normal":1.2,"damage_scale_extra":1.4}}]},{"id":"soloShip","name":"独行","category":"special","minimum":1,"condition":"BOARD","stackable":false,"thresholds":[],"description":"<在场1名【独行】干员>【独行】干员攻击力和生命值+60%，初始技力+15（在场2名及以上【独行】干员时失效）","effects":[{"key":"env_gbuff_new","params":{"key":"act2autochess_bond_eff_solo","atk":0.6,"max_hp":0.6,"sp":15.0}}]},{"id":"suntShip","name":"绝技","category":"special","minimum":2,"condition":"BOARD_ALL_CHESS","stackable":false,"thresholds":[2,5],"description":"<在场2名精锐状态的干员>精锐状态的干员攻击力+30%\n<在场5名精锐状态的干员>精锐状态的干员技力消耗-30%\n（所有干员的精锐状态均可激活盟约）","effects":[{"key":"env_gbuff_new","params":{"key":"act2autochess_bond_eff_sunt","power_char_cnt":2.0,"ex_char_cnt":5.0,"power_atk":0.3,"sp_ratio":0.7}}]},{"id":"docShip","name":"聚合","category":"additional","minimum":2,"condition":"BOARD","stackable":true,"thresholds":[2,3],"description":"【聚合】干员攻击范围内的我方单位每秒回复相当于该干员一定比例攻击力的生命值和一定比例攻击力的元素损伤（受层数影响）\n<在场3名【聚合】干员>【聚合】干员攻击范围内的所有干员获得一定比例的庇护（受层数影响）","effects":[{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_doc","heal_per_stack":0.0012,"heal_base":0.16,"power_bond_char_cnt":3.0,"damage_res_per_stack":0.0008,"damage_res_base":0.15,"ep_heal_per_stack":0.0006,"ep_heal_base":0.08}}]},{"id":"arcaneShip","name":"奥术","category":"additional","minimum":2,"condition":"BOARD","stackable":true,"thresholds":[2,3],"description":"【奥术】干员造成伤害时，额外附加一次一定攻击力的法术伤害（受层数影响）\n<在场3名不同【奥术】干员>场上所有敌人每次受到伤害时法术抗性降低（上限受层数影响）；【奥术】干员攻击范围内敌人的隐匿效果失效","effects":[{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_arcane","atk_per_stack":0.004,"atk_base":0.2,"power_bond_char_cnt":3.0}},{"key":"env_gbuff_new","params":{"key":"act3autochess_bond_eff_arcane_power[enemy]","power_bond_char_cnt":3.0,"magic_res_max_per_stack":-0.05,"magic_res_max_base":-30.0,"magic_res_add":-1.0,"magic_res_max_min":-100.0}}]}],"operators":[{"id":"char_4207_branch","charId":"char_4207_branch","name":"折桠","tier":1,"stars":5,"profession":"重装","branch":"不屈者","position":"MELEE","category":"preset","avatar":"./assets/people/char_4207_branch.svg","aliases":[],"roles":["convert"],"states":{"initial":{"slots":2,"bonds":["ursusShip","indomShip"],"traits":[{"id":"garrison_184_a","trigger":"SERVER_BATTLE_FIN","effectType":"SERVER_CONVERT_TEMP_BOND","text":"<进入休整期时>转化2层【乌萨斯】临时层数为固定层数","params":{"bond":"ursusShip","count":2.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["ursusShip","indomShip"],"traits":[{"id":"garrison_184_b","trigger":"SERVER_BATTLE_FIN","effectType":"SERVER_CONVERT_TEMP_BOND","text":"<进入休整期时>转化4层【乌萨斯】临时层数为固定层数","params":{"bond":"ursusShip","count":4.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_127_estell","charId":"char_127_estell","name":"艾丝黛尔","tier":1,"stars":4,"profession":"近卫","branch":"强攻手","position":"MELEE","category":"preset","avatar":"./assets/people/char_127_estell.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["sargonShip","soloShip"],"traits":[{"id":"garrison_42_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使已激活的【萨尔贡】层数+3（每回合至多叠加3层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"sargonShip","bond_add_type":"by_count","bond_add_count":3.0,"max_add_count_per_battle":3.0,"garrison_key":"garrison_42_a"}}]},"elite":{"slots":2,"bonds":["sargonShip","soloShip"],"traits":[{"id":"garrison_42_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使已激活的【萨尔贡】层数+6（每回合至多叠加6层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"sargonShip","bond_add_type":"by_count","bond_add_count":6.0,"max_add_count_per_battle":6.0,"garrison_key":"garrison_42_b"}}]}}},{"id":"char_143_ghost","charId":"char_143_ghost","name":"幽灵鲨","tier":1,"stars":5,"profession":"近卫","branch":"强攻手","position":"MELEE","category":"preset","avatar":"./assets/people/char_143_ghost.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["egirShip","indomShip"],"traits":[{"id":"garrison_57_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【阿戈尔】层数+1（每回合至多叠加1层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"egirShip","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":1.0,"garrison_key":"garrison_57_a"}}]},"elite":{"slots":2,"bonds":["egirShip","indomShip"],"traits":[{"id":"garrison_57_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【阿戈尔】层数+2（每回合至多叠加2层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"egirShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":2.0,"garrison_key":"garrison_57_b"}}]}}},{"id":"char_496_wildmn","charId":"char_496_wildmn","name":"野鬃","tier":1,"stars":5,"profession":"先锋","branch":"冲锋手","position":"MELEE","category":"preset","avatar":"./assets/people/char_496_wildmn.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["kazimierzShip","deputShip"],"traits":[{"id":"garrison_68_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【卡西米尔】层数+1（每回合至多叠加2层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"kazimierzShip","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":2.0,"garrison_key":"garrison_68_a"}}]},"elite":{"slots":2,"bonds":["kazimierzShip","deputShip"],"traits":[{"id":"garrison_68_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【卡西米尔】层数+2（每回合至多叠加4层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"kazimierzShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":4.0,"garrison_key":"garrison_68_b"}}]}}},{"id":"char_185_frncat","charId":"char_185_frncat","name":"慕斯","tier":1,"stars":4,"profession":"近卫","branch":"术战者","position":"MELEE","category":"preset","avatar":"./assets/people/char_185_frncat.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[{"id":"garrison_80_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【维多利亚】层数+3","params":{"bond":"victoriaShip","count":3.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[{"id":"garrison_80_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【维多利亚】层数+6","params":{"bond":"victoriaShip","count":6.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_199_yak","charId":"char_199_yak","name":"角峰","tier":1,"stars":4,"profession":"重装","branch":"铁卫","position":"MELEE","category":"preset","avatar":"./assets/people/char_199_yak.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["kjeragShip","steadShip"],"traits":[{"id":"garrison_50_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_UPGRADE_LAYER","text":"<获得时>【谢拉格】层数+{showtag_value_1}（每次触发后升级，至多叠加8层）","params":{"bond":"kjeragShip","count":1.0,"delta_count":1.0,"max_count":7.0}}]},"elite":{"slots":2,"bonds":["kjeragShip","steadShip"],"traits":[{"id":"garrison_50_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_UPGRADE_LAYER","text":"<获得时>【谢拉格】层数+{showtag_value_1}（每次触发后升级，至多叠加8层）","params":{"bond":"kjeragShip","count":1.0,"delta_count":1.0,"max_count":7.0}}]}}},{"id":"char_367_swllow","charId":"char_367_swllow","name":"灰喉","tier":1,"stars":5,"profession":"狙击","branch":"速射手","position":"RANGED","category":"preset","avatar":"./assets/people/char_367_swllow.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["preciShip"],"traits":[{"id":"garrison_206_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【精准】层数+2","params":{"bond":"preciShip","count":2.0}}]},"elite":{"slots":2,"bonds":["preciShip"],"traits":[{"id":"garrison_206_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【精准】层数+4","params":{"bond":"preciShip","count":4.0}}]}}},{"id":"char_469_indigo","charId":"char_469_indigo","name":"深靛","tier":1,"stars":4,"profession":"术师","branch":"秘术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_469_indigo.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["iberiaShip"],"traits":[{"id":"garrison_107_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【伊比利亚】层数+3","params":{"count":3.0,"bond":"iberiaShip","conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["iberiaShip"],"traits":[{"id":"garrison_107_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【伊比利亚】层数+6","params":{"count":6.0,"bond":"iberiaShip","conditionkey":"character_target_inboard"}}]}}},{"id":"char_328_cammou","charId":"char_328_cammou","name":"卡达","tier":1,"stars":4,"profession":"术师","branch":"驭械术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_328_cammou.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["arcaneShip","skillfulShip"],"traits":[{"id":"garrison_108_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【奥术】【灵巧】层数+1","params":{"bond":"arcaneShip,skillfulShip","count":1.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["arcaneShip","skillfulShip"],"traits":[{"id":"garrison_108_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【奥术】【灵巧】层数+2","params":{"bond":"arcaneShip,skillfulShip","count":2.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4166_varkis","charId":"char_4166_varkis","name":"摆渡人","tier":1,"stars":5,"profession":"近卫","branch":"强攻手","position":"MELEE","category":"preset","avatar":"./assets/people/char_4166_varkis.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["steadShip","indomShip"],"traits":[{"id":"garrison_111_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【坚守】【不屈】层数+1","params":{"bond":"steadShip,indomShip","count":1.0}}]},"elite":{"slots":2,"bonds":["steadShip","indomShip"],"traits":[{"id":"garrison_111_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【坚守】【不屈】层数+2","params":{"bond":"steadShip,indomShip","count":2.0}}]}}},{"id":"char_492_quercu","charId":"char_492_quercu","name":"夏栎","tier":1,"stars":5,"profession":"辅助","branch":"护佑者","position":"RANGED","category":"preset","avatar":"./assets/people/char_492_quercu.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["deputShip"],"traits":[{"id":"garrison_130_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_ACTIVATED_MOST_LAYER","text":"<休整期结束时>使当前已激活且层数最多的盟约层数+1（此干员在整备区也生效）","params":{"count":1.0}}]},"elite":{"slots":2,"bonds":["deputShip"],"traits":[{"id":"garrison_130_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_ACTIVATED_MOST_LAYER","text":"<休整期结束时>使当前已激活且层数最多的盟约层数+2（此干员在整备区也生效）","params":{"count":2.0}}]}}},{"id":"char_347_jaksel","charId":"char_347_jaksel","name":"杰克","tier":1,"stars":4,"profession":"近卫","branch":"斗士","position":"MELEE","category":"preset","avatar":"./assets/people/char_347_jaksel.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["raidShip"],"traits":[{"id":"garrison_131_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击力和生命上限+25%，造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）","params":{"key":"act1autochess_gar_eff_chaos","garrison_key":"garrison_131_a"}},{"id":"garrison_249_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击力和生命上限+25%","params":{"atk":1.25,"max_hp":1.25,"garrison_key":"garrison_249_a"}}]},"elite":{"slots":2,"bonds":["raidShip"],"traits":[{"id":"garrison_131_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击力和生命上限+50%，造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）","params":{"key":"act1autochess_gar_eff_chaos","garrison_key":"garrison_131_b"}},{"id":"garrison_249_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击力和生命上限+50%","params":{"atk":1.5,"max_hp":1.5,"garrison_key":"garrison_249_b"}}]}}},{"id":"char_193_frostl","charId":"char_193_frostl","name":"霜叶","tier":1,"stars":4,"profession":"近卫","branch":"领主","position":"MELEE","category":"preset","avatar":"./assets/people/char_193_frostl.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["skillfulShip"],"traits":[{"id":"garrison_135_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【灵巧】层数+2","params":{"bond":"skillfulShip","count":2.0}}]},"elite":{"slots":2,"bonds":["skillfulShip"],"traits":[{"id":"garrison_135_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【灵巧】层数+4","params":{"bond":"skillfulShip","count":4.0}}]}}},{"id":"char_325_bison","charId":"char_325_bison","name":"拜松","tier":1,"stars":5,"profession":"重装","branch":"铁卫","position":"MELEE","category":"preset","avatar":"./assets/people/char_325_bison.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["yanShip","steadShip"],"traits":[{"id":"garrison_34_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【炎】【坚守】层数+2","params":{"bond":"yanShip,steadShip","count":2.0}}]},"elite":{"slots":2,"bonds":["yanShip","steadShip"],"traits":[{"id":"garrison_34_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【炎】【坚守】层数+4","params":{"bond":"yanShip,steadShip","count":4.0}}]}}},{"id":"char_4041_chnut","charId":"char_4041_chnut","name":"褐果","tier":1,"stars":4,"profession":"医疗","branch":"行医","position":"RANGED","category":"preset","avatar":"./assets/people/char_4041_chnut.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["docShip"],"traits":[{"id":"garrison_244_a","trigger":"SERVER_CHESS_SOLD","effectType":"SERVER_ONCE_GOLD","text":"<售出时>下回合额外获得1资金","params":{"count":1.0}}]},"elite":{"slots":2,"bonds":["docShip"],"traits":[{"id":"garrison_244_b","trigger":"SERVER_CHESS_SOLD","effectType":"SERVER_ONCE_GOLD","text":"<售出时>下回合额外获得2资金","params":{"count":2.0}}]}}},{"id":"char_194_leto","charId":"char_194_leto","name":"烈夏","tier":1,"stars":5,"profession":"近卫","branch":"领主","position":"MELEE","category":"preset","avatar":"./assets/people/char_194_leto.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["ursusShip"],"traits":[{"id":"garrison_13_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗开始时>使已激活的【乌萨斯】临时层数+4","params":{"key":"act3autochess_gar_event_battlestart","garrison_key":"garrison_13_a","garrison_event_key":"gar_event_battlestart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_add_type":"by_count","bond_id":"ursusShip","bond_add_count":4.0,"bond_add_as_tmp":1.0}}]},"elite":{"slots":2,"bonds":["ursusShip"],"traits":[{"id":"garrison_13_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗开始时>使已激活的【乌萨斯】临时层数+8","params":{"key":"act3autochess_gar_event_battlestart","garrison_key":"garrison_13_b","garrison_event_key":"gar_event_battlestart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_add_type":"by_count","bond_id":"ursusShip","bond_add_count":8.0,"bond_add_as_tmp":1.0}}]}}},{"id":"char_219_meteo","charId":"char_219_meteo","name":"陨星","tier":1,"stars":5,"profession":"狙击","branch":"炮手","position":"RANGED","category":"preset","avatar":"./assets/people/char_219_meteo.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["swiftShip","skillfulShip"],"traits":[{"id":"garrison_102_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使已激活的【迅捷】【灵巧】层数+1（每回合至多叠加2层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"swiftShip,skillfulShip","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":2.0,"garrison_key":"garrison_102_a"}}]},"elite":{"slots":2,"bonds":["swiftShip","skillfulShip"],"traits":[{"id":"garrison_102_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使已激活的【迅捷】【灵巧】层数+2（每回合至多叠加4层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"swiftShip,skillfulShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":4.0,"garrison_key":"garrison_102_b"}}]}}},{"id":"char_140_whitew","charId":"char_140_whitew","name":"拉普兰德","tier":1,"stars":5,"profession":"近卫","branch":"领主","position":"MELEE","category":"preset","avatar":"./assets/people/char_140_whitew.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["siracusaShip","soloShip"],"traits":[{"id":"garrison_211_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【叙拉古】层数+3","params":{"bond":"siracusaShip","count":3.0}}]},"elite":{"slots":2,"bonds":["siracusaShip","soloShip"],"traits":[{"id":"garrison_211_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【叙拉古】层数+6","params":{"bond":"siracusaShip","count":6.0}}]}}},{"id":"char_183_skgoat","charId":"char_183_skgoat","name":"地灵","tier":1,"stars":4,"profession":"辅助","branch":"凝滞师","position":"RANGED","category":"preset","avatar":"./assets/people/char_183_skgoat.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["lethaniaShip","soloShip"],"traits":[{"id":"garrison_01_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒，使已激活的【莱塔尼亚】层数+2（每回合至多叠加4层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_event_key":"gar_event_enemykilled_inrange","garrison_key":"garrison_01_a","kill_count":1.0,"bond_type":"bond_by_id","bond_id":"lethaniaShip","bond_add_count":2.0,"bond_add_type":"by_count","max_add_count_per_battle":4.0,"garrison_type":"garrison_add_bond","use_attack_range":1.0}}]},"elite":{"slots":2,"bonds":["lethaniaShip","soloShip"],"traits":[{"id":"garrison_01_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒，使已激活的【莱塔尼亚】层数+4（每回合至多叠加8层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_event_key":"gar_event_enemykilled_inrange","garrison_key":"garrison_01_b","kill_count":1.0,"bond_type":"bond_by_id","bond_id":"lethaniaShip","bond_add_count":4.0,"bond_add_type":"by_count","max_add_count_per_battle":8.0,"garrison_type":"garrison_add_bond","use_attack_range":1.0}}]}}},{"id":"char_4169_caledo","charId":"char_4169_caledo","name":"镜匠","tier":1,"stars":5,"profession":"重装","branch":"本源铁卫","position":"MELEE","category":"preset","avatar":"./assets/people/char_4169_caledo.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[{"id":"garrison_252_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的附加盟约层数+1","params":{"bond":"arcaneShip,skillfulShip,indomShip,steadShip,preciShip,docShip,miraShip,raidShip,swiftShip,visiShip,deputShip,investShip","count":1.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[{"id":"garrison_252_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的附加盟约层数+1（此干员在整备区也生效）","params":{"bond":"arcaneShip,skillfulShip,indomShip,steadShip,preciShip,docShip,miraShip,raidShip,swiftShip,visiShip,deputShip,investShip","count":1.0}}]}}},{"id":"char_499_kaitou","charId":"char_499_kaitou","name":"折光","tier":2,"stars":5,"profession":"术师","branch":"本源术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_499_kaitou.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["lethaniaShip","preciShip"],"traits":[{"id":"garrison_205_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【莱塔尼亚】【精准】层数+3","params":{"bond":"lethaniaShip,preciShip","count":3.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["lethaniaShip","preciShip"],"traits":[{"id":"garrison_205_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【莱塔尼亚】【精准】层数+6","params":{"bond":"lethaniaShip,preciShip","count":6.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_129_bluep","charId":"char_129_bluep","name":"蓝毒","tier":2,"stars":5,"profession":"狙击","branch":"速射手","position":"RANGED","category":"preset","avatar":"./assets/people/char_129_bluep.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["iberiaShip"],"traits":[{"id":"garrison_26_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【伊比利亚】每叠加2层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":2.0,"bond_id":"iberiaShip","atk":0.01,"garrison_key":"garrison_26_a"}}]},"elite":{"slots":2,"bonds":["iberiaShip"],"traits":[{"id":"garrison_26_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【伊比利亚】每叠加1层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":1.0,"bond_id":"iberiaShip","atk":0.01,"garrison_key":"garrison_26_b"}}]}}},{"id":"char_381_bubble","charId":"char_381_bubble","name":"泡泡","tier":2,"stars":4,"profession":"重装","branch":"铁卫","position":"MELEE","category":"preset","avatar":"./assets/people/char_381_bubble.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["sargonShip","steadShip"],"traits":[{"id":"garrison_43_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使已激活的【萨尔贡】【坚守】层数+5（每回合至多叠加5层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"sargonShip,steadShip","bond_add_type":"by_count","bond_add_count":5.0,"max_add_count_per_battle":5.0,"garrison_key":"garrison_43_a"}}]},"elite":{"slots":2,"bonds":["sargonShip","steadShip"],"traits":[{"id":"garrison_43_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使已激活的【萨尔贡】【坚守】层数+10（每回合至多叠加10层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"sargonShip,steadShip","bond_add_type":"by_count","bond_add_count":10.0,"max_add_count_per_battle":10.0,"garrison_key":"garrison_43_b"}}]}}},{"id":"char_4139_papyrs","charId":"char_4139_papyrs","name":"莎草","tier":2,"stars":5,"profession":"医疗","branch":"链愈师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4139_papyrs.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["sargonShip","docShip"],"traits":[{"id":"garrison_44_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>每次开启技能时使身前一格干员回复2点技力","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_key":"garrison_44_a","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_233_a","garrison_trigger_buff_key":"act3autochess_gar_effect_addsp_inrange"}},{"id":"garrison_233_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"使身前一格干员回复2点技力","params":{"key":"act3autochess_gar_effect_addsp_inrange","garrison_key":"garrison_233_a","sp":2.0,"range_id":"1-5","use_attack_range":0.0}}]},"elite":{"slots":2,"bonds":["sargonShip","docShip"],"traits":[{"id":"garrison_44_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>每次开启技能时使身前一格干员回复4点技力","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_key":"garrison_44_b","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_233_b","garrison_trigger_buff_key":"act3autochess_gar_effect_addsp_inrange"}},{"id":"garrison_233_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"使身前一格干员回复4点技力","params":{"key":"act3autochess_gar_effect_addsp_inrange","garrison_key":"garrison_233_b","sp":4.0,"range_id":"1-5","use_attack_range":0.0}}]}}},{"id":"char_4211_snhunt","charId":"char_4211_snhunt","name":"雪猎","tier":2,"stars":5,"profession":"狙击","branch":"猎手","position":"RANGED","category":"preset","avatar":"./assets/people/char_4211_snhunt.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["kjeragShip","preciShip"],"traits":[{"id":"garrison_51_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【谢拉格】【精准】层数+4","params":{"bond":"kjeragShip,preciShip","count":4.0}}]},"elite":{"slots":2,"bonds":["kjeragShip","preciShip"],"traits":[{"id":"garrison_51_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【谢拉格】【精准】层数+8","params":{"bond":"kjeragShip,preciShip","count":8.0}}]}}},{"id":"char_237_gravel","charId":"char_237_gravel","name":"砾","tier":2,"stars":4,"profession":"特种","branch":"处决者","position":"MELEE","category":"preset","avatar":"./assets/people/char_237_gravel.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["kazimierzShip","indomShip"],"traits":[{"id":"garrison_67_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【卡西米尔】【不屈】层数+2（每场战斗至多叠加12层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"kazimierzShip,indomShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":12.0,"garrison_key":"garrison_67_a"}}]},"elite":{"slots":2,"bonds":["kazimierzShip","indomShip"],"traits":[{"id":"garrison_67_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【卡西米尔】【不屈】层数+4（每场战斗至多叠加24层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"kazimierzShip,indomShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":24.0,"garrison_key":"garrison_67_b"}}]}}},{"id":"char_4031_liesel","charId":"char_4031_liesel","name":"复奏","tier":2,"stars":5,"profession":"术师","branch":"扩散术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4031_liesel.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["lethaniaShip","siracusaShip","miraShip"],"traits":[{"id":"garrison_05_a","trigger":"SERVER_REFRESH_SHOP","effectType":"SERVER_GAIN_BOND_LAYER_BY_REFRESH_CNT","text":"<刷新时>若为本回合首次主动刷新，使已激活的【莱塔尼亚】【叙拉古】层数+3（此干员在整备区也生效）","params":{"refresh_cnt":1.0,"bond":"siracusaShip,lethaniaShip","layer":3.0}}]},"elite":{"slots":2,"bonds":["lethaniaShip","siracusaShip","miraShip"],"traits":[{"id":"garrison_05_b","trigger":"SERVER_REFRESH_SHOP","effectType":"SERVER_GAIN_BOND_LAYER_BY_REFRESH_CNT","text":"<刷新时>若为本回合首次主动刷新，使已激活的【叙拉古】【莱塔尼亚】层数+6（此干员在整备区也生效）","params":{"refresh_cnt":1.0,"bond":"siracusaShip,lethaniaShip","layer":6.0}}]}}},{"id":"char_346_aosta","charId":"char_346_aosta","name":"奥斯塔","tier":2,"stars":5,"profession":"狙击","branch":"散射手","position":"RANGED","category":"preset","avatar":"./assets/people/char_346_aosta.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["siracusaShip"],"traits":[{"id":"garrison_74_a","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_FREE_REFRESH_UPGRADE_COUNT","text":"<获得时>获得{showtag_value_1}次免费刷新（触发2次后升级，至多获得3次免费刷新）","params":{"count":1.0,"n":2.0,"delta_count":1.0,"max_count":2.0}}]},"elite":{"slots":2,"bonds":["siracusaShip"],"traits":[{"id":"garrison_74_b","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_FREE_REFRESH_UPGRADE_COUNT","text":"<获得时>获得{showtag_value_1}次免费刷新（触发2次后升级，至多获得3次免费刷新）","params":{"count":1.0,"n":2.0,"delta_count":1.0,"max_count":2.0}}]}}},{"id":"char_4198_christ","charId":"char_4198_christ","name":"Miss.Christine","tier":2,"stars":5,"profession":"术师","branch":"本源术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4198_christ.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["victoriaShip","arcaneShip"],"traits":[{"id":"garrison_82_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【维多利亚】【奥术】层数+3","params":{"bond":"victoriaShip,arcaneShip","count":3.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["victoriaShip","arcaneShip"],"traits":[{"id":"garrison_82_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【维多利亚】【奥术】层数+6","params":{"bond":"victoriaShip,arcaneShip","count":6.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4114_harold","charId":"char_4114_harold","name":"哈洛德","tier":2,"stars":5,"profession":"医疗","branch":"行医","position":"RANGED","category":"preset","avatar":"./assets/people/char_4114_harold.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["victoriaShip","kjeragShip"],"traits":[{"id":"garrison_89_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<获得时>自身所属盟约层数+4（无需激活盟约）；<战斗中>【维多利亚】【谢拉格】每叠加5层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":5.0,"bond_id":"victoriaShip,kjeragShip","atk":0.01,"garrison_key":"garrison_89_a"}},{"id":"garrison_248_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_CHESS_ALL","text":"<获得时>自身所属盟约层数+4（无需激活盟约）","params":{"count":4.0}}]},"elite":{"slots":2,"bonds":["victoriaShip","kjeragShip"],"traits":[{"id":"garrison_89_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<获得时>自身所属盟约层数+8（无需激活盟约）；<战斗中>【维多利亚】【谢拉格】每叠加5层，本干员攻击力+2%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":5.0,"bond_id":"victoriaShip,kjeragShip","atk":0.02,"garrison_key":"garrison_89_b"}},{"id":"garrison_248_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_CHESS_ALL","text":"<获得时>自身所属盟约层数+8（无需激活盟约）","params":{"count":8.0}}]}}},{"id":"char_4165_ctrail","charId":"char_4165_ctrail","name":"云迹","tier":2,"stars":4,"profession":"特种","branch":"巡空者","position":"MELEE","category":"preset","avatar":"./assets/people/char_4165_ctrail.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["skillfulShip","miraShip"],"traits":[{"id":"garrison_104_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使自身已激活的盟约层数+3（每回合至多叠加6层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":3.0,"max_add_count_per_battle":6.0,"garrison_key":"garrison_104_a"}}]},"elite":{"slots":2,"bonds":["skillfulShip","miraShip"],"traits":[{"id":"garrison_104_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使自身已激活的盟约层数+6（每回合至多叠加12层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":6.0,"max_add_count_per_battle":12.0,"garrison_key":"garrison_104_b"}}]}}},{"id":"char_150_snakek","charId":"char_150_snakek","name":"蛇屠箱","tier":2,"stars":4,"profession":"重装","branch":"铁卫","position":"MELEE","category":"preset","avatar":"./assets/people/char_150_snakek.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["steadShip"],"traits":[{"id":"garrison_201_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【坚守】层数+4","params":{"bond":"steadShip","count":4.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["steadShip"],"traits":[{"id":"garrison_201_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【坚守】层数+8","params":{"bond":"steadShip","count":8.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_258_podego","charId":"char_258_podego","name":"波登可","tier":2,"stars":4,"profession":"辅助","branch":"凝滞师","position":"RANGED","category":"preset","avatar":"./assets/people/char_258_podego.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["docShip","swiftShip"],"traits":[{"id":"garrison_116_a","trigger":"SERVER_CHESS_SOLD","effectType":"SERVER_ONCE_GOLD","text":"<售出时>下回合额外获得1资金","params":{"count":1.0}}]},"elite":{"slots":2,"bonds":["docShip","swiftShip"],"traits":[{"id":"garrison_116_b","trigger":"SERVER_CHESS_SOLD","effectType":"SERVER_ONCE_GOLD","text":"<售出时>下回合额外获得2资金","params":{"count":2.0}}]}}},{"id":"char_1027_greyy2","charId":"char_1027_greyy2","name":"承曦格雷伊","tier":2,"stars":5,"profession":"狙击","branch":"投掷手","position":"RANGED","category":"preset","avatar":"./assets/people/char_1027_greyy2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["preciShip","skillfulShip"],"traits":[{"id":"garrison_119_a","trigger":"SERVER_GAIN","effectType":"SERVER_POOL_EQUIP","text":"<获得时>获得一件灵巧涡轮手套、精准狙击镜或随身身份牌","params":{"pool":"pool_equip_greyy","count":1.0}}]},"elite":{"slots":2,"bonds":["preciShip","skillfulShip"],"traits":[{"id":"garrison_119_b","trigger":"SERVER_GAIN","effectType":"SERVER_POOL_EQUIP","text":"<获得时>获得一件灵巧涡轮手套、精准狙击镜或随身身份牌，重复一次","params":{"pool":"pool_equip_greyy","count":2.0}}]}}},{"id":"char_4151_tinman","charId":"char_4151_tinman","name":"锡人","tier":2,"stars":5,"profession":"特种","branch":"炼金师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4151_tinman.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["investShip"],"traits":[{"id":"garrison_120_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【投资人】层数+4","params":{"bond":"investShip","count":4.0}}]},"elite":{"slots":2,"bonds":["investShip"],"traits":[{"id":"garrison_120_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【投资人】层数+8","params":{"bond":"investShip","count":8.0}}]}}},{"id":"char_337_utage","charId":"char_337_utage","name":"宴","tier":2,"stars":4,"profession":"近卫","branch":"武者","position":"MELEE","category":"preset","avatar":"./assets/people/char_337_utage.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["indomShip"],"traits":[{"id":"garrison_251_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_SELF_SELL_PRICE_DELTA","text":"<休整期结束时>自身售出价格+1（自身售出价格至多为3）","params":{"count":1.0,"max":2.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["indomShip"],"traits":[{"id":"garrison_251_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_SELF_SELL_PRICE_DELTA","text":"<休整期结束时>自身售出价格+2（自身售出价格至多为6）","params":{"count":2.0,"max":5.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4147_mitm","charId":"char_4147_mitm","name":"渡桥","tier":2,"stars":5,"profession":"先锋","branch":"战术家","position":"RANGED","category":"preset","avatar":"./assets/people/char_4147_mitm.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["visiShip"],"traits":[{"id":"garrison_138_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_POSITION","text":"<休整期结束时>使自身及身前一格干员已激活的盟约层数+2","params":{"dir":"front","count":2.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["visiShip"],"traits":[{"id":"garrison_138_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_POSITION","text":"<休整期结束时>使自身及身前一格干员已激活的盟约层数+4","params":{"dir":"front","count":4.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_274_astesi","charId":"char_274_astesi","name":"星极","tier":2,"stars":5,"profession":"近卫","branch":"术战者","position":"MELEE","category":"preset","avatar":"./assets/people/char_274_astesi.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["miraShip"],"traits":[{"id":"garrison_103_a","trigger":"IN_BATTLE","effectType":"NONE","text":"只需两名本干员即可合成精锐","params":{"garrison_key":"garrison_103_a"}}]},"elite":{"slots":2,"bonds":["miraShip"],"traits":[{"id":"garrison_103_b","trigger":"IN_BATTLE","effectType":"NONE","text":"只需两名本干员即可合成精锐","params":{"garrison_key":"garrison_103_b"}}]}}},{"id":"char_4163_rosesa","charId":"char_4163_rosesa","name":"瑰盐","tier":2,"stars":5,"profession":"医疗","branch":"群愈师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4163_rosesa.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["iberiaShip","docShip"],"traits":[{"id":"garrison_219_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【伊比利亚】每叠加3层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":3.0,"bond_id":"iberiaShip","atk":0.01,"garrison_key":"garrison_219_a"}}]},"elite":{"slots":2,"bonds":["iberiaShip","docShip"],"traits":[{"id":"garrison_219_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【伊比利亚】每叠加3层，本干员攻击力+2%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":3.0,"bond_id":"iberiaShip","atk":0.02,"garrison_key":"garrison_219_b"}}]}}},{"id":"char_195_glassb","charId":"char_195_glassb","name":"真理","tier":2,"stars":5,"profession":"辅助","branch":"凝滞师","position":"RANGED","category":"preset","avatar":"./assets/people/char_195_glassb.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["ursusShip","arcaneShip"],"traits":[{"id":"garrison_18_a","trigger":"SERVER_PRICE","effectType":"SERVER_CHESS_PRICE","text":"购买价格为1","params":{"price":2.0}}]},"elite":{"slots":2,"bonds":["ursusShip","arcaneShip"],"traits":[{"id":"garrison_18_b","trigger":"SERVER_PRICE","effectType":"SERVER_CHESS_PRICE","text":"购买价格为1","params":{"price":2.0}}]}}},{"id":"char_333_sidero","charId":"char_333_sidero","name":"铸铁","tier":2,"stars":5,"profession":"近卫","branch":"术战者","position":"MELEE","category":"preset","avatar":"./assets/people/char_333_sidero.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["raidShip"],"traits":[{"id":"garrison_250_a","trigger":"SERVER_GAIN","effectType":"SERVER_SELF_SELL_PRICE_FIXED","text":"售出价格为2","params":{"price":2.0}}]},"elite":{"slots":2,"bonds":["raidShip"],"traits":[{"id":"garrison_250_b","trigger":"SERVER_GAIN","effectType":"SERVER_SELF_SELL_PRICE_FIXED","text":"售出价格为4","params":{"price":4.0}}]}}},{"id":"char_135_halo","charId":"char_135_halo","name":"星源","tier":2,"stars":5,"profession":"术师","branch":"链术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_135_halo.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["deputShip","miraShip"],"traits":[{"id":"garrison_215_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_ACTIVATED_MOST_LAYER","text":"<休整期结束时>使当前已激活且层数最多的盟约层数+2（此干员在整备区也生效）","params":{"count":2.0}}]},"elite":{"slots":2,"bonds":["deputShip","miraShip"],"traits":[{"id":"garrison_215_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_ACTIVATED_MOST_LAYER","text":"<休整期结束时>使当前已激活且层数最多的盟约层数+4（此干员在整备区也生效）","params":{"count":4.0}}]}}},{"id":"char_218_cuttle","charId":"char_218_cuttle","name":"安哲拉","tier":2,"stars":5,"profession":"狙击","branch":"神射手","position":"RANGED","category":"preset","avatar":"./assets/people/char_218_cuttle.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["egirShip","deputShip"],"traits":[{"id":"garrison_66_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每击倒一名敌人或我方干员使已激活的【阿戈尔】【助力】层数+3（每回合至多叠加9层）","params":{"key":"act1autochess_gar_event_selfkillenemy","garrison_key":"garrison_66_a","garrison_event_key":"gar_event_selfkillenemy","garrison_type":"garrison_add_bond","check_cnt":1.0,"bond_type":"bond_by_id","bond_id":"egirShip,deputShip","bond_add_type":"by_count","bond_add_count":3.0,"max_add_count_per_battle":9.0}}]},"elite":{"slots":2,"bonds":["egirShip","deputShip"],"traits":[{"id":"garrison_66_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每击倒一名敌人或我方干员使已激活的【阿戈尔】【助力】层数+6（每回合至多叠加18层）","params":{"key":"act1autochess_gar_event_selfkillenemy","garrison_key":"garrison_66_b","garrison_event_key":"gar_event_selfkillenemy","garrison_type":"garrison_add_bond","check_cnt":1.0,"bond_type":"bond_by_id","bond_id":"egirShip,deputShip","bond_add_type":"by_count","bond_add_count":6.0,"max_add_count_per_battle":18.0}}]}}},{"id":"char_4078_bdhkgt","charId":"char_4078_bdhkgt","name":"截云","tier":2,"stars":5,"profession":"狙击","branch":"炮手","position":"RANGED","category":"preset","avatar":"./assets/people/char_4078_bdhkgt.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["yanShip","preciShip"],"traits":[{"id":"garrison_35_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<获得时>获得等同于当前调度中心等级的【炎】层数","params":{"add_method":"shoplv","bond":"yanShip","multi":1.0}}]},"elite":{"slots":2,"bonds":["yanShip","preciShip"],"traits":[{"id":"garrison_35_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<获得时>获得等同于当前调度中心等级两倍的【炎】层数","params":{"add_method":"shoplv","bond":"yanShip","multi":2.0}}]}}},{"id":"char_4047_pianst","charId":"char_4047_pianst","name":"车尔尼","tier":3,"stars":5,"profession":"重装","branch":"驭法铁卫","position":"MELEE","category":"preset","avatar":"./assets/people/char_4047_pianst.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["lethaniaShip","steadShip"],"traits":[{"id":"garrison_210_a","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得一件“莱塔尼亚小鼓”","params":{"chess":"chess_item_4_09_e_a","count":1.0}}]},"elite":{"slots":2,"bonds":["lethaniaShip","steadShip"],"traits":[{"id":"garrison_210_b","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得两件“莱塔尼亚小鼓”","params":{"chess":"chess_item_4_09_e_a","count":2.0}}]}}},{"id":"char_426_billro","charId":"char_426_billro","name":"卡涅利安","tier":3,"stars":6,"profession":"术师","branch":"阵法术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_426_billro.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["lethaniaShip","sargonShip","swiftShip"],"traits":[{"id":"garrison_07_a","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得一件“迅捷作战粮”","params":{"chess":"chess_item_3_04_e_a","count":1.0}}]},"elite":{"slots":2,"bonds":["lethaniaShip","sargonShip","swiftShip"],"traits":[{"id":"garrison_07_b","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得两件“迅捷作战粮”","params":{"chess":"chess_item_3_04_e_a","count":2.0}}]}}},{"id":"char_4224_turdus","charId":"char_4224_turdus","name":"乌啾","tier":3,"stars":5,"profession":"医疗","branch":"链愈师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4224_turdus.svg","aliases":[],"roles":["convert"],"states":{"initial":{"slots":2,"bonds":["ursusShip","docShip"],"traits":[{"id":"garrison_21_a","trigger":"SERVER_BATTLE_FIN","effectType":"SERVER_CONVERT_TEMP_BOND_BY_BOND_CHAR","text":"<进入休整期时>场上每有一名【乌萨斯】干员，转化1层【乌萨斯】临时层数为固定层数","params":{"bond":"ursusShip","bond2":"ursusShip","count":1.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["ursusShip","docShip"],"traits":[{"id":"garrison_21_b","trigger":"SERVER_BATTLE_FIN","effectType":"SERVER_CONVERT_TEMP_BOND_BY_BOND_CHAR","text":"<进入休整期时>场上每有一名【乌萨斯】干员，转化2层【乌萨斯】临时层数为固定层数","params":{"bond":"ursusShip","bond2":"ursusShip","count":2.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4066_highmo","charId":"char_4066_highmo","name":"海沫","tier":3,"stars":5,"profession":"近卫","branch":"收割者","position":"MELEE","category":"preset","avatar":"./assets/people/char_4066_highmo.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["iberiaShip","skillfulShip"],"traits":[{"id":"garrison_27_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_SELF_SELL_PRICE_DELTA","text":"<休整期结束时>自身售出价格+1（自身售出价格至多为4）","params":{"count":1.0,"max":3.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["iberiaShip","skillfulShip"],"traits":[{"id":"garrison_27_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_SELF_SELL_PRICE_DELTA","text":"<休整期结束时>自身售出价格+2（自身售出价格至多为8）","params":{"count":2.0,"max":7.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4232_hbound","charId":"char_4232_hbound","name":"旅骨","tier":3,"stars":5,"profession":"特种","branch":"炼金师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4232_hbound.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["iberiaShip","preciShip"],"traits":[{"id":"garrison_28_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_POSITION_COUNT_SELL_PRICE","text":"<休整期结束时>使自身及身前一格干员已激活的盟约叠加等同于其售出价格的层数","params":{"dir":"front","count":1.0,"multi":1.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["iberiaShip","preciShip"],"traits":[{"id":"garrison_28_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_POSITION_COUNT_SELL_PRICE","text":"<休整期结束时>使自身及身前一格干员已激活的盟约叠加等同于其售出价格2倍的层数","params":{"dir":"front","count":1.0,"multi":2.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4222_taraxa","charId":"char_4222_taraxa","name":"风絮","tier":3,"stars":5,"profession":"医疗","branch":"守望者","position":"RANGED","category":"preset","avatar":"./assets/people/char_4222_taraxa.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["yanShip","docShip"],"traits":[{"id":"garrison_36_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>本回合每获得过一名干员(已获得{showtag_value_1}名)，使已激活的【炎】【聚合】层数+2（每回合至多叠加16层）","params":{"add_method":"round_gain_char","bond":"yanShip,docShip","multi":2.0,"max":16.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["yanShip","docShip"],"traits":[{"id":"garrison_36_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>本回合每获得过一名干员(已获得{showtag_value_1}名)，使已激活的【炎】【聚合】层数+4（每回合至多叠加32层）","params":{"add_method":"round_gain_char","bond":"yanShip,docShip","multi":4.0,"max":32.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_422_aurora","charId":"char_422_aurora","name":"极光","tier":3,"stars":5,"profession":"重装","branch":"决战者","position":"MELEE","category":"preset","avatar":"./assets/people/char_422_aurora.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["kjeragShip"],"traits":[{"id":"garrison_88_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>对每名敌人首次造成伤害时使目标陷入4秒寒冷","params":{"key":"act3autochess_gar_effect_firstdamgecold","cold":4.0,"garrison_key":"garrison_88_a"}}]},"elite":{"slots":2,"bonds":["kjeragShip"],"traits":[{"id":"garrison_88_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>对每名敌人首次造成伤害时使目标陷入8秒寒冷","params":{"key":"act3autochess_gar_effect_firstdamgecold","cold":8.0,"garrison_key":"garrison_88_b"}}]}}},{"id":"char_4013_kjera","charId":"char_4013_kjera","name":"耶拉","tier":3,"stars":5,"profession":"术师","branch":"驭械术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4013_kjera.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["kjeragShip","miraShip"],"traits":[{"id":"garrison_52_a","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得一件“谢拉格不融冰”","params":{"chess":"chess_item_4_10_e_a","count":1.0}}]},"elite":{"slots":2,"bonds":["kjeragShip","miraShip"],"traits":[{"id":"garrison_52_b","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得两件“谢拉格不融冰”","params":{"chess":"chess_item_4_10_e_a","count":2.0}}]}}},{"id":"char_174_slbell","charId":"char_174_slbell","name":"初雪","tier":3,"stars":5,"profession":"辅助","branch":"削弱者","position":"RANGED","category":"preset","avatar":"./assets/people/char_174_slbell.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["kjeragShip","emptyShip","swiftShip"],"traits":[{"id":"garrison_54_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人进入冻结使已激活的【谢拉格】层数+1（每回合至多叠加16层）","params":{"key":"act1autochess_gar_event_enemy_abflag_inrange","garrison_event_key":"gar_event_enemy_abflag_inrange","check_ab_flag":16.0,"prob":1.0,"garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"kjeragShip","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":16.0,"garrison_key":"garrison_54_a","at_root":1.0}}]},"elite":{"slots":2,"bonds":["kjeragShip","emptyShip","swiftShip"],"traits":[{"id":"garrison_54_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人进入冻结使已激活的【谢拉格】层数+2（每回合至多叠加32层）","params":{"key":"act1autochess_gar_event_enemy_abflag_inrange","garrison_event_key":"gar_event_enemy_abflag_inrange","check_ab_flag":16.0,"prob":1.0,"garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"kjeragShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":32.0,"garrison_key":"garrison_54_b","at_root":1.0}}]}}},{"id":"char_4137_udflow","charId":"char_4137_udflow","name":"深巡","tier":3,"stars":5,"profession":"重装","branch":"哨戒铁卫","position":"MELEE","category":"preset","avatar":"./assets/people/char_4137_udflow.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["egirShip","steadShip"],"traits":[{"id":"garrison_60_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>部署时【阿戈尔】盟约每叠加20层，使自身及周围四格的干员攻击速度+1，持续30秒","params":{"key":"act2autochess_gar_event_onstart","garrison_key":"garrison_60_a","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_key":"act3autochess_gar_effect_attrbybond_inrange","garrison_trigger_buff_garrison_key":"garrison_142_a"}},{"id":"garrison_142_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"【阿戈尔】盟约每叠加20层，使自身及周围四格的干员攻击速度+1，持续30秒","params":{"key":"act3autochess_gar_effect_attrbybond_inrange","bond_id":"egirShip","denominator":20.0,"attr_duration":30.0,"range_id":"x-5","attack_speed_base":1.0,"garrison_key":"garrison_142_a"}}]},"elite":{"slots":2,"bonds":["egirShip","steadShip"],"traits":[{"id":"garrison_60_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>部署时【阿戈尔】盟约每叠加10层，使自身及周围四格的干员攻击速度+1，持续30秒","params":{"key":"act2autochess_gar_event_onstart","garrison_key":"garrison_60_b","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_key":"act3autochess_gar_effect_attrbybond_inrange","garrison_trigger_buff_garrison_key":"garrison_142_b"}},{"id":"garrison_142_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"【阿戈尔】盟约每叠加10层，使自身及周围四格的干员攻击速度+1，持续30秒","params":{"key":"act3autochess_gar_effect_attrbybond_inrange","bond_id":"egirShip","denominator":10.0,"attr_duration":30.0,"range_id":"x-5","attack_speed_base":1.0,"garrison_key":"garrison_142_b"}}]}}},{"id":"char_263_skadi","charId":"char_263_skadi","name":"斯卡蒂","tier":3,"stars":6,"profession":"近卫","branch":"无畏者","position":"MELEE","category":"slot","avatar":"./assets/people/char_263_skadi.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["egirShip","raidShip"],"traits":[{"id":"garrison_225_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【阿戈尔】层数+4（每场战斗至多叠加8层）","params":{"key":"act2autochess_gar_event_onstart","garrison_key":"garrison_225_a","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"egirShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":8.0}}]},"elite":{"slots":2,"bonds":["egirShip","raidShip"],"traits":[{"id":"garrison_225_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【阿戈尔】层数+8（每场战斗至多叠加16层）","params":{"key":"act2autochess_gar_event_onstart","garrison_key":"garrison_225_b","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"egirShip","bond_add_type":"by_count","bond_add_count":8.0,"max_add_count_per_battle":16.0}}]}}},{"id":"char_423_blemsh","charId":"char_423_blemsh","name":"瑕光","tier":3,"stars":6,"profession":"重装","branch":"守护者","position":"MELEE","category":"slot","avatar":"./assets/people/char_423_blemsh.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["kazimierzShip","raidShip"],"traits":[{"id":"garrison_69_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使自身已激活的盟约层数+3（每场战斗至多叠加9层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":3.0,"max_add_count_per_battle":9.0,"garrison_key":"garrison_69_a"}}]},"elite":{"slots":2,"bonds":["kazimierzShip","raidShip"],"traits":[{"id":"garrison_69_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使自身已激活的盟约层数+6（每场战斗至多叠加18层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":6.0,"max_add_count_per_battle":18.0,"garrison_key":"garrison_69_b"}}]}}},{"id":"char_4026_vulpis","charId":"char_4026_vulpis","name":"忍冬","tier":3,"stars":6,"profession":"先锋","branch":"尖兵","position":"MELEE","category":"slot","avatar":"./assets/people/char_4026_vulpis.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["siracusaShip","swiftShip"],"traits":[{"id":"garrison_239_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_CHESS_ALL","text":"<获得时>自身所属盟约层数+6（无需激活盟约）","params":{"count":6.0}}]},"elite":{"slots":2,"bonds":["siracusaShip","swiftShip"],"traits":[{"id":"garrison_239_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_CHESS_ALL","text":"<获得时>自身所属盟约层数+12（无需激活盟约）","params":{"count":12.0}}]}}},{"id":"char_427_vigil","charId":"char_427_vigil","name":"伺夜","tier":3,"stars":6,"profession":"先锋","branch":"战术家","position":"RANGED","category":"preset","avatar":"./assets/people/char_427_vigil.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["siracusaShip","preciShip"],"traits":[{"id":"garrison_75_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）；\n每击倒一名敌人使已激活的【叙拉古】【精准】层数+2（每回合至多叠加8层）","params":{"key":"act1autochess_gar_eff_chaos","garrison_key":"garrison_75_a"}},{"id":"garrison_76_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每击倒一名敌人使已激活的【叙拉古】【精准】层数+2（每回合至多叠加8层）","params":{"key":"act1autochess_gar_event_selfkillenemy","garrison_event_key":"gar_event_selfkillenemy","garrison_type":"garrison_add_bond","check_cnt":1.0,"bond_type":"bond_by_id","bond_id":"siracusaShip,preciShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":8.0,"garrison_key":"garrison_76_a"}}]},"elite":{"slots":2,"bonds":["siracusaShip","preciShip"],"traits":[{"id":"garrison_75_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）；\n每击倒一名敌人使已激活的【叙拉古】【精准】层数+4（每回合至多叠加16层）","params":{"key":"act1autochess_gar_eff_chaos","garrison_key":"garrison_75_b"}},{"id":"garrison_76_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每击倒一名敌人使已激活的【叙拉古】【精准】层数+4（每回合至多叠加16层）","params":{"key":"act1autochess_gar_event_selfkillenemy","garrison_event_key":"gar_event_selfkillenemy","garrison_type":"garrison_add_bond","check_cnt":1.0,"bond_type":"bond_by_id","bond_id":"siracusaShip,preciShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":16.0,"garrison_key":"garrison_76_b"}}]}}},{"id":"char_4177_brigid","charId":"char_4177_brigid","name":"水灯心","tier":3,"stars":5,"profession":"狙击","branch":"回环射手","position":"RANGED","category":"preset","avatar":"./assets/people/char_4177_brigid.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip","soloShip","skillfulShip"],"traits":[{"id":"garrison_176_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）","params":{"key":"act1autochess_gar_eff_chaos","garrison_key":"garrison_176_a"}}]},"elite":{"slots":2,"bonds":["victoriaShip","soloShip","skillfulShip"],"traits":[{"id":"garrison_176_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）","params":{"key":"act1autochess_gar_eff_chaos","garrison_key":"garrison_176_b"}}]}}},{"id":"char_332_archet","charId":"char_332_archet","name":"空弦","tier":3,"stars":6,"profession":"狙击","branch":"速射手","position":"RANGED","category":"slot","avatar":"./assets/people/char_332_archet.svg","aliases":["兰登","archetto"],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["preciShip","visiShip"],"traits":[{"id":"garrison_93_a","trigger":"SERVER_PREP_START","effectType":"SERVER_ADD_BOND_POSITION","text":"<进入休整期时>使自身及身前一格干员已激活的盟约层数+3","params":{"dir":"front","count":3.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["preciShip","visiShip"],"traits":[{"id":"garrison_93_b","trigger":"SERVER_PREP_START","effectType":"SERVER_ADD_BOND_POSITION","text":"<进入休整期时>使自身及身前一格干员已激活的盟约层数+6","params":{"dir":"front","count":6.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4203_kichi","charId":"char_4203_kichi","name":"吉星","tier":3,"stars":5,"profession":"狙击","branch":"散射手","position":"RANGED","category":"preset","avatar":"./assets/people/char_4203_kichi.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["miraShip"],"traits":[{"id":"garrison_98_a","trigger":"SERVER_CHESS_SOLD","effectType":"SERVER_SELL_CHESS_GAIN_SPECIAL_GOODS","text":"<售出时>进行一次I阶干员的免费特殊招募\n本干员合成为精锐状态后，上述特殊招募变为V阶干员","params":{"pool1":"pool_chess_shop_1_reward","pool2":"pool_chess_shop_1_reward","pool3":"pool_chess_shop_1_reward","pool4":"pool_chess_shop_1_reward","pool5":"pool_chess_shop_1_reward","pool6":"pool_chess_shop_1_reward","max_pool":"pool_chess_shop_1_reward"}}]},"elite":{"slots":2,"bonds":["miraShip"],"traits":[{"id":"garrison_98_b","trigger":"SERVER_CHESS_SOLD","effectType":"SERVER_SELL_CHESS_GAIN_SPECIAL_GOODS","text":"<售出时>进行一次V阶干员的免费特殊招募","params":{"pool1":"pool_chess_shop_5_reward","pool2":"pool_chess_shop_5_reward","pool3":"pool_chess_shop_5_reward","pool4":"pool_chess_shop_5_reward","pool5":"pool_chess_shop_5_reward","pool6":"pool_chess_shop_5_reward","max_pool":"pool_chess_shop_5_reward"}}]}}},{"id":"char_355_ethan","charId":"char_355_ethan","name":"伊桑","tier":3,"stars":4,"profession":"特种","branch":"伏击客","position":"MELEE","category":"preset","avatar":"./assets/people/char_355_ethan.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["arcaneShip","raidShip"],"traits":[{"id":"garrison_200_a","trigger":"SERVER_CHESS_SOLD","effectType":"SERVER_MOST_BOND","text":"<售出时>随机获得一名当前人数最多盟约的干员（不高于当前调度中心等级；无法获得自身）","params":{}}]},"elite":{"slots":2,"bonds":["arcaneShip","raidShip"],"traits":[{"id":"garrison_200_b","trigger":"SERVER_CHESS_SOLD","effectType":"SERVER_MOST_BOND","text":"<售出时>随机获得一名当前人数最多盟约的干员（不高于当前调度中心等级；无法获得自身）","params":{}}]}}},{"id":"char_484_robrta","charId":"char_484_robrta","name":"罗比菈塔","tier":3,"stars":4,"profession":"辅助","branch":"工匠","position":"MELEE","category":"preset","avatar":"./assets/people/char_484_robrta.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["steadShip","deputShip"],"traits":[{"id":"garrison_110_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>同一行每有1名干员，使已激活的【坚守】【助力】层数+2","params":{"add_method":"same_row","bond":"steadShip,deputShip","multi":2.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["steadShip","deputShip"],"traits":[{"id":"garrison_110_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>同一行每有1名干员，使已激活的【坚守】【助力】层数+4","params":{"add_method":"same_row","bond":"steadShip,deputShip","multi":4.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_1036_fang2","charId":"char_1036_fang2","name":"历阵锐枪芬","tier":3,"stars":5,"profession":"先锋","branch":"冲锋手","position":"MELEE","category":"preset","avatar":"./assets/people/char_1036_fang2.svg","aliases":["异芬","芬"],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["kazimierzShip","visiShip"],"traits":[{"id":"garrison_170_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>被击倒时召唤整备区的一名【卡西米尔】干员（优先选择最右侧）上场，并使整备区干员的当前再部署时间-30%","params":{"key":"act1autochess_gar_event_selfdead","garrison_key":"garrison_170_a","garrison_event_key":"gar_event_selfdead","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_171_a","garrison_trigger_buff_key":"act3autochess_gar_effect_minus_respawn"}},{"id":"garrison_171_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"整备区干员的当前再部署时间-30%","params":{"key":"act3autochess_gar_effect_minus_respawn","use_to_hand":1.0,"use_to_attackrange":0.0,"is_ratio":1.0,"remaining_respawn_time":0.7,"garrison_key":"garrison_171_a"}},{"id":"garrison_223_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>被击倒时召唤整备区的一名【卡西米尔】干员（优先选择最右侧）上场","params":{"key":"act1autochess_gar_event_selfdead","garrison_key":"garrison_223_a","garrison_type":"garrison_trigger_buff","garrison_event_key":"gar_event_selfdead","garrison_trigger_buff_key":"act3autochess_gar_effect_switchcharinhand[trigger]","garrison_trigger_buff_garrison_key":"garrison_224_a"}},{"id":"garrison_224_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"召唤整备区的一名【卡西米尔】干员（优先选择最右侧）上场","params":{"key":"act3autochess_gar_effect_switchcharinhand[trigger]","garrison_key":"garrison_224_a","switch_bond_id":"kazimierzShip"}}]},"elite":{"slots":2,"bonds":["kazimierzShip","visiShip"],"traits":[{"id":"garrison_170_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>被击倒时召唤整备区的一名【卡西米尔】干员（优先选择最右侧）上场，并使整备区干员的当前再部署时间-60%","params":{"key":"act1autochess_gar_event_selfdead","garrison_key":"garrison_170_b","garrison_event_key":"gar_event_selfdead","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_171_b","garrison_trigger_buff_key":"act3autochess_gar_effect_minus_respawn"}},{"id":"garrison_171_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"整备区干员的当前再部署时间-60%","params":{"key":"act3autochess_gar_effect_minus_respawn","use_to_hand":1.0,"use_to_attackrange":0.0,"is_ratio":1.0,"remaining_respawn_time":0.4,"garrison_key":"garrison_171_b"}},{"id":"garrison_223_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>被击倒时召唤整备区的一名【卡西米尔】干员（优先选择最右侧）上场","params":{"key":"act1autochess_gar_event_selfdead","garrison_key":"garrison_223_b","garrison_type":"garrison_trigger_buff","garrison_event_key":"gar_event_selfdead","garrison_trigger_buff_key":"act3autochess_gar_effect_switchcharinhand[trigger]","garrison_trigger_buff_garrison_key":"garrison_224_b"}},{"id":"garrison_224_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"召唤整备区的一名【卡西米尔】干员（优先选择最右侧）上场","params":{"key":"act3autochess_gar_effect_switchcharinhand[trigger]","garrison_key":"garrison_224_b","switch_bond_id":"kazimierzShip"}}]}}},{"id":"char_4162_cathy","charId":"char_4162_cathy","name":"凯瑟琳","tier":3,"stars":5,"profession":"辅助","branch":"工匠","position":"MELEE","category":"preset","avatar":"./assets/people/char_4162_cathy.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip","visiShip"],"traits":[{"id":"garrison_139_a","trigger":"SERVER_GAIN","effectType":"SERVER_POOL_EQUIP","text":"<获得时>获得一件维式重锤，小概率获得特殊维式重锤","params":{"pool":"pool_equip_kathe_0","count":1.0}}]},"elite":{"slots":2,"bonds":["victoriaShip","visiShip"],"traits":[{"id":"garrison_139_b","trigger":"SERVER_GAIN","effectType":"SERVER_POOL_EQUIP","text":"<获得时>获得一件特殊维式重锤，小概率获得终极维式重锤","params":{"pool":"pool_equip_rockr","count":1.0}}]}}},{"id":"char_616_pithst","charId":"char_616_pithst","name":"盟约·辅助干员","tier":3,"stars":4,"profession":"辅助","branch":"巫役","position":"RANGED","category":"special","avatar":"./assets/people/char_616_pithst.svg","aliases":["pith","调和干员"],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["maniShip"],"traits":[{"id":"garrison_149_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击力和生命上限+20%","params":{"atk":1.2,"max_hp":1.2,"garrison_key":"garrison_149_a"}}]},"elite":{"slots":2,"bonds":["maniShip"],"traits":[{"id":"garrison_149_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击力和生命上限+40%","params":{"atk":1.4,"max_hp":1.4,"garrison_key":"garrison_149_b"}}]}}},{"id":"char_4016_kazema","charId":"char_4016_kazema","name":"风丸","tier":3,"stars":5,"profession":"特种","branch":"傀儡师","position":"MELEE","category":"preset","avatar":"./assets/people/char_4016_kazema.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["indomShip"],"traits":[{"id":"garrison_124_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>自身被击倒或与傀儡发生替换时使已激活的【不屈】层数+2（每回合至多叠加10层）","params":{"key":"act1autochess_gar_event_selfdead","garrison_event_key":"gar_event_selfdead","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"indomShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":10.0,"garrison_key":"garrison_124_a"}}]},"elite":{"slots":2,"bonds":["indomShip"],"traits":[{"id":"garrison_124_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>自身被击倒或与傀儡发生替换时使已激活的【不屈】层数+4（每回合至多叠加20层）","params":{"key":"act1autochess_gar_event_selfdead","garrison_event_key":"gar_event_selfdead","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"indomShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":20.0,"garrison_key":"garrison_124_b"}}]}}},{"id":"char_4054_malist","charId":"char_4054_malist","name":"至简","tier":3,"stars":5,"profession":"术师","branch":"驭械术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4054_malist.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["sargonShip"],"traits":[{"id":"garrison_46_a","trigger":"SERVER_PRICE","effectType":"SERVER_CHESS_PRICE","text":"购买价格为1","params":{"price":2.0}}]},"elite":{"slots":2,"bonds":["sargonShip"],"traits":[{"id":"garrison_46_b","trigger":"SERVER_PRICE","effectType":"SERVER_CHESS_PRICE","text":"购买价格为1","params":{"price":2.0}}]}}},{"id":"char_4245_alga","charId":"char_4245_alga","name":"奥尔佳","tier":3,"stars":5,"profession":"近卫","branch":"教官","position":"MELEE","category":"preset","avatar":"./assets/people/char_4245_alga.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["ursusShip","skillfulShip"],"traits":[{"id":"garrison_22_a","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得一件乌萨斯呼吸器","params":{"chess":"chess_item_3_12_e_a","count":1.0}}]},"elite":{"slots":2,"bonds":["ursusShip","skillfulShip"],"traits":[{"id":"garrison_22_b","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得两件乌萨斯呼吸器","params":{"chess":"chess_item_3_12_e_a","count":2.0}}]}}},{"id":"char_488_buildr","charId":"char_488_buildr","name":"青枳","tier":3,"stars":5,"profession":"先锋","branch":"尖兵","position":"MELEE","category":"preset","avatar":"./assets/people/char_488_buildr.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["steadShip","swiftShip"],"traits":[{"id":"garrison_207_a","trigger":"SERVER_PREP_START","effectType":"SERVER_ADD_BOND_POSITION","text":"<进入休整期时>使自身及身后一格干员已激活的盟约层数+3","params":{"dir":"behind","count":3.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["steadShip","swiftShip"],"traits":[{"id":"garrison_207_b","trigger":"SERVER_PREP_START","effectType":"SERVER_ADD_BOND_POSITION","text":"<进入休整期时>使自身及身后一格干员已激活的盟约层数+6","params":{"dir":"behind","count":6.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_308_swire","charId":"char_308_swire","name":"诗怀雅","tier":3,"stars":5,"profession":"近卫","branch":"教官","position":"MELEE","category":"preset","avatar":"./assets/people/char_308_swire.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[{"id":"garrison_136_a","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得一枚“盟约之币”","params":{"chess":"chess_item_1_03_e_a","count":1.0}}]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[{"id":"garrison_136_b","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得两枚“盟约之币”","params":{"chess":"chess_item_1_03_e_a","count":2.0}}]}}},{"id":"char_4046_ebnhlz","charId":"char_4046_ebnhlz","name":"黑键","tier":4,"stars":6,"profession":"术师","branch":"秘术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_4046_ebnhlz.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["lethaniaShip"],"traits":[{"id":"garrison_08_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【莱塔尼亚】层数+1（每回合至多叠加14层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","kill_count":1.0,"bond_type":"bond_by_id","bond_id":"lethaniaShip","bond_add_count":1.0,"bond_add_type":"by_count","max_add_count_per_battle":14.0,"bond_use_char_range":1.0,"garrison_type":"garrison_add_bond","garrison_key":"garrison_08_a","garrison_event_key":"gar_event_enemykilled_inrange"}}]},"elite":{"slots":2,"bonds":["lethaniaShip"],"traits":[{"id":"garrison_08_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【莱塔尼亚】层数+2（每回合至多叠加28层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","kill_count":1.0,"bond_type":"bond_by_id","bond_id":"lethaniaShip","bond_add_count":2.0,"bond_add_type":"by_count","max_add_count_per_battle":28.0,"bond_use_char_range":1.0,"garrison_type":"garrison_add_bond","garrison_key":"garrison_08_b","garrison_event_key":"gar_event_enemykilled_inrange"}}]}}},{"id":"char_180_amgoat","charId":"char_180_amgoat","name":"艾雅法拉","tier":4,"stars":6,"profession":"术师","branch":"中坚术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_180_amgoat.svg","aliases":["小羊"],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["lethaniaShip","arcaneShip"],"traits":[{"id":"garrison_09_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【莱塔尼亚】【奥术】每叠加2层，本干员技力自然回复速度+0.02/秒，攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","garrison_key":"garrison_09_a","divide_num":2.0,"bond_id":"lethaniaShip,arcaneShip","atk":0.01,"sp_recovery_per_sec":0.02}}]},"elite":{"slots":2,"bonds":["lethaniaShip","arcaneShip"],"traits":[{"id":"garrison_09_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【莱塔尼亚】【奥术】每叠加1层，本干员技力自然回复速度+0.02/秒，攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","garrison_key":"garrison_09_b","divide_num":1.0,"bond_id":"lethaniaShip,arcaneShip","atk":0.01,"sp_recovery_per_sec":0.02}}]}}},{"id":"char_188_helage","charId":"char_188_helage","name":"赫拉格","tier":4,"stars":6,"profession":"近卫","branch":"武者","position":"MELEE","category":"slot","avatar":"./assets/people/char_188_helage.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["ursusShip","raidShip"],"traits":[{"id":"garrison_16_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【乌萨斯】【突袭】层数+4（每场战斗至多叠加12层）","params":{"key":"act2autochess_gar_event_onstart","garrison_key":"garrison_16_a","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"ursusShip,raidShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":12.0}}]},"elite":{"slots":2,"bonds":["ursusShip","raidShip"],"traits":[{"id":"garrison_16_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【乌萨斯】【突袭】层数+8（每场战斗至多叠加24层）","params":{"key":"act2autochess_gar_event_onstart","garrison_key":"garrison_16_b","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"ursusShip,raidShip","bond_add_type":"by_count","bond_add_count":8.0,"max_add_count_per_battle":24.0}}]}}},{"id":"char_4226_veen","charId":"char_4226_veen","name":"维伊","tier":4,"stars":6,"profession":"术师","branch":"秘术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4226_veen.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["ursusShip"],"traits":[{"id":"garrison_24_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【乌萨斯】每叠加2层，本干员攻击速度+1","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":2.0,"bond_id":"ursusShip","attack_speed":1.0,"garrison_key":"garrison_24_a"}}]},"elite":{"slots":2,"bonds":["ursusShip"],"traits":[{"id":"garrison_24_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【乌萨斯】每叠加1层，本干员攻击速度+1","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":1.0,"bond_id":"ursusShip","attack_speed":1.0,"garrison_key":"garrison_24_b"}}]}}},{"id":"char_400_weedy","charId":"char_400_weedy","name":"温蒂","tier":4,"stars":6,"profession":"特种","branch":"推击手","position":"MELEE","category":"slot","avatar":"./assets/people/char_400_weedy.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["iberiaShip","steadShip"],"traits":[{"id":"garrison_30_a","trigger":"SERVER_GAIN","effectType":"SERVER_SELF_SELL_PRICE_FIXED","text":"售出价格为3","params":{"price":3.0}}]},"elite":{"slots":2,"bonds":["iberiaShip","steadShip"],"traits":[{"id":"garrison_30_b","trigger":"SERVER_GAIN","effectType":"SERVER_SELF_SELL_PRICE_FIXED","text":"售出价格为6","params":{"price":6.0}}]}}},{"id":"char_4042_lumen","charId":"char_4042_lumen","name":"流明","tier":4,"stars":6,"profession":"医疗","branch":"疗养师","position":"RANGED","category":"preset","avatar":"./assets/people/char_4042_lumen.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["iberiaShip","docShip"],"traits":[{"id":"garrison_31_a","trigger":"SERVER_BATTLE_FIN","effectType":"SERVER_ADD_ACTIVATED_BOND_BY_ALIVE_CHAR","text":"<战斗结束时>每有一名存活的我方干员，使已激活的【伊比利亚】【聚合】层数+1","params":{"bond":"iberiaShip,docShip","count":1.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["iberiaShip","docShip"],"traits":[{"id":"garrison_31_b","trigger":"SERVER_BATTLE_FIN","effectType":"SERVER_ADD_ACTIVATED_BOND_BY_ALIVE_CHAR","text":"<战斗结束时>每有一名存活的我方干员，使已激活的【伊比利亚】【聚合】层数+2","params":{"bond":"iberiaShip,docShip","count":2.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_2026_yu","charId":"char_2026_yu","name":"余","tier":4,"stars":6,"profession":"重装","branch":"本源铁卫","position":"MELEE","category":"slot","avatar":"./assets/people/char_2026_yu.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[{"id":"garrison_38_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格每有一名敌人触发元素损伤爆发使自身已激活的盟约层数+1（每回合至多叠加8层）","params":{"key":"act3autochess_gar_event_enemy_epbreak_inrange","at_root":1.0,"garrison_event_key":"gar_event_enemy_epbreak_inrange","garrison_prob_key":1.0,"garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":8.0,"garrison_key":"garrison_38_a","range_id":"x-4"}}]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[{"id":"garrison_38_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格每有一名敌人触发元素损伤爆发使自身已激活的盟约层数+2（每回合至多叠加16层）","params":{"key":"act3autochess_gar_event_enemy_epbreak_inrange","at_root":1.0,"garrison_event_key":"gar_event_enemy_epbreak_inrange","garrison_prob_key":1.0,"garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":16.0,"garrison_key":"garrison_38_b","range_id":"x-4"}}]}}},{"id":"char_416_zumama","charId":"char_416_zumama","name":"森蚺","tier":4,"stars":6,"profession":"重装","branch":"决战者","position":"MELEE","category":"slot","avatar":"./assets/people/char_416_zumama.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["sargonShip","indomShip"],"traits":[{"id":"garrison_162_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【萨尔贡】【不屈】盟约层数+6（每回合至多叠加12层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"sargonShip,indomShip","bond_add_type":"by_count","bond_add_count":6.0,"max_add_count_per_battle":12.0,"garrison_key":"garrison_162_a"}}]},"elite":{"slots":2,"bonds":["sargonShip","indomShip"],"traits":[{"id":"garrison_162_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【萨尔贡】【不屈】盟约层数+12（每回合至多叠加24层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"sargonShip,indomShip","bond_add_type":"by_count","bond_add_count":12.0,"max_add_count_per_battle":24.0,"garrison_key":"garrison_162_b"}}]}}},{"id":"char_206_gnosis","charId":"char_206_gnosis","name":"灵知","tier":4,"stars":6,"profession":"辅助","branch":"削弱者","position":"RANGED","category":"slot","avatar":"./assets/people/char_206_gnosis.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["kjeragShip"],"traits":[{"id":"garrison_55_a","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_SPECIAL_REFRESH_BOND_CHAR","text":"<获得时>获得一次特殊刷新，下次刷新至少出现一名谢拉格干员","params":{"count":1.0,"bond":"kjeragShip"}}]},"elite":{"slots":2,"bonds":["kjeragShip"],"traits":[{"id":"garrison_55_b","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_SPECIAL_REFRESH_BOND_CHAR","text":"<获得时>获得一次特殊刷新，下次刷新至少出现两名谢拉格干员","params":{"count":2.0,"bond":"kjeragShip"}}]}}},{"id":"char_1023_ghost2","charId":"char_1023_ghost2","name":"归溟幽灵鲨","tier":4,"stars":6,"profession":"特种","branch":"傀儡师","position":"MELEE","category":"slot","avatar":"./assets/people/char_1023_ghost2.svg","aliases":["归鲨","sp鲨"],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["egirShip"],"traits":[{"id":"garrison_62_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>自身被击倒或与替身发生替换时使周围八格的【阿戈尔】干员回复5点技力","params":{"key":"act1autochess_gar_event_selfdead","garrison_key":"garrison_62_a","garrison_event_key":"gar_event_selfdead","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_146_a","garrison_trigger_buff_key":"act3autochess_gar_effect_addsp_inrange"}},{"id":"garrison_146_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"使周围八格的【阿戈尔】干员回复5点技力","params":{"key":"act3autochess_gar_effect_addsp_inrange","garrison_key":"garrison_146_a","range_id":"x-4","sp":5.0,"bond_id":"egirShip"}}]},"elite":{"slots":2,"bonds":["egirShip"],"traits":[{"id":"garrison_62_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>自身被击倒或与替身发生替换时使周围八格的【阿戈尔】干员回复10点技力","params":{"key":"act1autochess_gar_event_selfdead","garrison_key":"garrison_62_b","garrison_event_key":"gar_event_selfdead","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_146_b","garrison_trigger_buff_key":"act3autochess_gar_effect_addsp_inrange"}},{"id":"garrison_146_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"使周围八格的【阿戈尔】干员回复10点技力","params":{"key":"act3autochess_gar_effect_addsp_inrange","garrison_key":"garrison_146_b","range_id":"x-4","sp":10.0,"bond_id":"egirShip"}}]}}},{"id":"char_437_mizuki","charId":"char_437_mizuki","name":"水月","tier":4,"stars":6,"profession":"特种","branch":"伏击客","position":"MELEE","category":"slot","avatar":"./assets/people/char_437_mizuki.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["egirShip","skillfulShip"],"traits":[{"id":"garrison_59_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【阿戈尔】盟约每叠加20层，自身及周围四格干员每次造成伤害时使目标移动速度-1%，持续3秒","params":{"key":"act3autochess_gar_effect_attackslow_inrange","range_id":"x-5","bond_id":"egirShip","denominator":20.0,"numerator":-0.01,"slow_duration":3.0,"at_root":1.0,"garrison_key":"garrison_59_a"}}]},"elite":{"slots":2,"bonds":["egirShip","skillfulShip"],"traits":[{"id":"garrison_59_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【阿戈尔】盟约每叠加10层，自身及周围四格干员每次造成伤害时使目标移动速度-1%，持续3秒","params":{"key":"act3autochess_gar_effect_attackslow_inrange","range_id":"x-5","bond_id":"egirShip","denominator":10.0,"numerator":-0.01,"slow_duration":3.0,"at_root":1.0,"garrison_key":"garrison_59_b"}}]}}},{"id":"char_430_fartth","charId":"char_430_fartth","name":"远牙","tier":4,"stars":6,"profession":"狙击","branch":"神射手","position":"RANGED","category":"slot","avatar":"./assets/people/char_430_fartth.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["kazimierzShip","preciShip"],"traits":[{"id":"garrison_70_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击范围内每有一名敌人被击倒使攻击范围内及整备区中的干员再部署时间-3秒","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_70_a","garrison_type":"garrison_trigger_buff","garrison_event_key":"gar_event_enemykilled_inrange","kill_count":1.0,"garrison_trigger_buff_key":"act3autochess_gar_effect_minus_respawn","garrison_trigger_buff_garrison_key":"garrison_150_a"}},{"id":"garrison_150_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"攻击范围内及整备区干员的再部署时间-3秒","params":{"key":"act3autochess_gar_effect_minus_respawn","use_to_hand":1.0,"use_to_attackrange":1.0,"remaining_respawn_time":3.0,"is_ratio":0.0,"garrison_key":"garrison_150_a"}}]},"elite":{"slots":2,"bonds":["kazimierzShip","preciShip"],"traits":[{"id":"garrison_70_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击范围内每有一名敌人被击倒使攻击范围内及整备区中的干员再部署时间-6秒","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_70_b","garrison_type":"garrison_trigger_buff","garrison_event_key":"gar_event_enemykilled_inrange","kill_count":1.0,"garrison_trigger_buff_key":"act3autochess_gar_effect_minus_respawn","garrison_trigger_buff_garrison_key":"garrison_150_b"}},{"id":"garrison_150_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"攻击范围内及整备区干员的再部署时间-6秒","params":{"key":"act3autochess_gar_effect_minus_respawn","use_to_hand":1.0,"use_to_attackrange":1.0,"remaining_respawn_time":6.0,"is_ratio":0.0,"garrison_key":"garrison_150_b"}}]}}},{"id":"char_4064_mlynar","charId":"char_4064_mlynar","name":"玛恩纳","tier":4,"stars":6,"profession":"近卫","branch":"解放者","position":"MELEE","category":"slot","avatar":"./assets/people/char_4064_mlynar.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["kazimierzShip"],"traits":[{"id":"garrison_71_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【卡西米尔】每叠加5层，本干员部署后100秒内基础攻击力+10、基础生命上限+50","params":{"key":"act2autochess_gar_eff_attrByBond_add_onstart","divide_num":5.0,"bond_id":"kazimierzShip","atk":10.0,"max_hp":50.0,"duration":100.0,"garrison_key":"garrison_71_a"}}]},"elite":{"slots":2,"bonds":["kazimierzShip"],"traits":[{"id":"garrison_71_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【卡西米尔】每叠加5层，本干员部署后100秒内基础攻击力+20、基础生命上限+100","params":{"key":"act2autochess_gar_eff_attrByBond_add_onstart","divide_num":5.0,"bond_id":"kazimierzShip","atk":20.0,"max_hp":100.0,"duration":100.0,"garrison_key":"garrison_71_b"}}]}}},{"id":"char_1034_jesca2","charId":"char_1034_jesca2","name":"涤火杰西卡","tier":4,"stars":6,"profession":"重装","branch":"哨戒铁卫","position":"MELEE","category":"slot","avatar":"./assets/people/char_1034_jesca2.svg","aliases":["异杰","猫猫头","jessica"],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["victoriaShip","steadShip"],"traits":[{"id":"garrison_83_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_BOARD_EQUIP_CHAR","text":"<休整期结束时>场上每有一名携带装备的干员，使已激活的【维多利亚】【坚守】层数+2","params":{"bond":"victoriaShip,steadShip","count":2.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["victoriaShip","steadShip"],"traits":[{"id":"garrison_83_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_BOARD_EQUIP_CHAR","text":"<休整期结束时>场上每有一名携带装备的干员，使已激活的【维多利亚】【坚守】层数+4","params":{"bond":"victoriaShip,steadShip","count":4.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4072_ironmn","charId":"char_4072_ironmn","name":"白铁","tier":4,"stars":6,"profession":"辅助","branch":"工匠","position":"MELEE","category":"slot","avatar":"./assets/people/char_4072_ironmn.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip","deputShip"],"traits":[{"id":"garrison_84_a","trigger":"SERVER_PREP_START","effectType":"SERVER_UPGRADE_SELF_EQUIP","text":"<进入休整期时>使自身携带的装备变为精锐版本","params":{"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["victoriaShip","deputShip"],"traits":[{"id":"garrison_84_b","trigger":"SERVER_PREP_START","effectType":"SERVER_UPGRADE_SELF_EQUIP","text":"<进入休整期时>使自身携带的装备变为精锐版本","params":{"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4065_judge","charId":"char_4065_judge","name":"斥罪","tier":4,"stars":6,"profession":"重装","branch":"不屈者","position":"MELEE","category":"slot","avatar":"./assets/people/char_4065_judge.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["siracusaShip","indomShip"],"traits":[{"id":"garrison_90_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【叙拉古】【不屈】每叠加3层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":3.0,"bond_id":"siracusaShip,indomShip","atk":0.01,"garrison_key":"garrison_90_a"}}]},"elite":{"slots":2,"bonds":["siracusaShip","indomShip"],"traits":[{"id":"garrison_90_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【叙拉古】【不屈】每叠加3层，本干员攻击力+2%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":3.0,"bond_id":"siracusaShip,indomShip","atk":0.02,"garrison_key":"garrison_90_b"}}]}}},{"id":"char_113_cqbw","charId":"char_113_cqbw","name":"W","tier":4,"stars":6,"profession":"狙击","branch":"炮手","position":"RANGED","category":"slot","avatar":"./assets/people/char_113_cqbw.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["swiftShip"],"traits":[{"id":"garrison_245_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【迅捷】层数+12","params":{"bond":"swiftShip","count":12.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["swiftShip"],"traits":[{"id":"garrison_245_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【迅捷】层数+24","params":{"bond":"swiftShip","count":24.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4027_heyak","charId":"char_4027_heyak","name":"霍尔海雅","tier":4,"stars":6,"profession":"术师","branch":"中坚术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_4027_heyak.svg","aliases":["蛇蛇","风蛇","heyak","ho'olheyak"],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["arcaneShip","preciShip"],"traits":[{"id":"garrison_101_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使自身已激活的盟约层数+4（每场战斗至多叠加8层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":8.0,"garrison_key":"garrison_101_a"}}]},"elite":{"slots":2,"bonds":["arcaneShip","preciShip"],"traits":[{"id":"garrison_101_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使自身已激活的盟约层数+8（每场战斗至多叠加16层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":8.0,"max_add_count_per_battle":16.0,"garrison_key":"garrison_101_b"}}]}}},{"id":"char_264_f12yin","charId":"char_264_f12yin","name":"山","tier":4,"stars":6,"profession":"近卫","branch":"斗士","position":"MELEE","category":"slot","avatar":"./assets/people/char_264_f12yin.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["investShip"],"traits":[{"id":"garrison_140_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）","params":{"key":"act1autochess_gar_eff_chaos","garrison_key":"garrison_140_a"}}]},"elite":{"slots":2,"bonds":["investShip"],"traits":[{"id":"garrison_140_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）","params":{"key":"act1autochess_gar_eff_chaos","garrison_key":"garrison_140_b"}}]}}},{"id":"char_1031_slent2","charId":"char_1031_slent2","name":"淬羽赫默","tier":4,"stars":6,"profession":"辅助","branch":"护佑者","position":"RANGED","category":"preset","avatar":"./assets/people/char_1031_slent2.svg","aliases":["异赫","赫默"],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["deputShip"],"traits":[{"id":"garrison_129_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_IN_HAND","text":"<休整期结束时>使整备区每名干员已激活的盟约层数+1","params":{"count":1.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["deputShip"],"traits":[{"id":"garrison_129_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_IN_HAND","text":"<休整期结束时>使整备区每名干员已激活的盟约层数+2","params":{"count":2.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4088_hodrer","charId":"char_4088_hodrer","name":"赫德雷","tier":4,"stars":6,"profession":"近卫","branch":"重剑手","position":"MELEE","category":"slot","avatar":"./assets/people/char_4088_hodrer.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["raidShip"],"traits":[{"id":"garrison_132_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【突袭】层数+4（每回合至多叠加16层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"raidShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":16.0,"garrison_key":"garrison_132_a"}}]},"elite":{"slots":2,"bonds":["raidShip"],"traits":[{"id":"garrison_132_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【突袭】层数+8（每回合至多叠加32层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"raidShip","bond_add_type":"by_count","bond_add_count":8.0,"max_add_count_per_battle":32.0,"garrison_key":"garrison_132_b"}}]}}},{"id":"char_179_cgbird","charId":"char_179_cgbird","name":"夜莺","tier":4,"stars":6,"profession":"医疗","branch":"群愈师","position":"RANGED","category":"slot","avatar":"./assets/people/char_179_cgbird.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["docShip","emptyShip"],"traits":[{"id":"garrison_163_a","trigger":"SERVER_BATTLE_FIN","effectType":"SERVER_ADD_ACTIVATED_BOND_BY_ALIVE_CHAR","text":"<战斗结束时>每有一名存活的我方干员，使自身已激活的盟约层数+1","params":{"bond":"SELF","count":1.0,"max_count":9.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["docShip","emptyShip"],"traits":[{"id":"garrison_163_b","trigger":"SERVER_BATTLE_FIN","effectType":"SERVER_ADD_ACTIVATED_BOND_BY_ALIVE_CHAR","text":"<战斗结束时>每有一名存活的我方干员，使自身已激活的盟约层数+2","params":{"bond":"SELF","count":2.0,"max_count":18.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4082_qiubai","charId":"char_4082_qiubai","name":"仇白","tier":4,"stars":6,"profession":"近卫","branch":"领主","position":"MELEE","category":"slot","avatar":"./assets/people/char_4082_qiubai.svg","aliases":["qiubai","qb"],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["yanShip","skillfulShip"],"traits":[{"id":"garrison_37_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【炎】【灵巧】层数+6","params":{"bond":"yanShip,skillfulShip","count":6.0}}]},"elite":{"slots":2,"bonds":["yanShip","skillfulShip"],"traits":[{"id":"garrison_37_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【炎】【灵巧】层数+12","params":{"bond":"yanShip,skillfulShip","count":12.0}}]}}},{"id":"char_472_pasngr","charId":"char_472_pasngr","name":"异客","tier":4,"stars":6,"profession":"术师","branch":"链术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_472_pasngr.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["sargonShip","arcaneShip"],"traits":[{"id":"garrison_161_a","trigger":"SERVER_PREP_START","effectType":"SERVER_POOL_EQUIP","text":"<进入休整期时>获得1件“盟约之币”或“萨尔贡浓茶”，有小概率发现“拟态物质”","params":{"pool":"pool_equip_pasngr","count":1.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["sargonShip","arcaneShip"],"traits":[{"id":"garrison_161_b","trigger":"SERVER_PREP_START","effectType":"SERVER_POOL_EQUIP","text":"<进入休整期时>获得2件“盟约之币”或“萨尔贡浓茶”，有小概率发现“拟态物质”","params":{"pool":"pool_equip_pasngr","count":2.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_291_aglina","charId":"char_291_aglina","name":"安洁莉娜","tier":4,"stars":6,"profession":"辅助","branch":"凝滞师","position":"RANGED","category":"slot","avatar":"./assets/people/char_291_aglina.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["siracusaShip","miraShip"],"traits":[{"id":"garrison_91_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_REFRESH_CNT_MULTIPLIER_BOND_LAYER","text":"<休整期结束时>本回合每进行过1次刷新(已刷新{showtag_value_1}次)，使已激活的【叙拉古】层数+2（每回合至多叠加8层），【奇迹】层数+1（每回合至多叠加4层）","params":{"bond":"siracusaShip","multiplier":2.0,"max_layer":8.0,"conditionkey":"character_target_inboard"}},{"id":"garrison_236_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_REFRESH_CNT_MULTIPLIER_BOND_LAYER","text":"<休整期结束时>本回合每进行过1次刷新(已刷新{showtag_value_1}次)，使已激活的【奇迹】层数+1（每回合至多叠加4层）","params":{"bond":"miraShip","multiplier":1.0,"max_layer":4.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["siracusaShip","miraShip"],"traits":[{"id":"garrison_91_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_REFRESH_CNT_MULTIPLIER_BOND_LAYER","text":"<休整期结束时>本回合每进行过1次刷新(已刷新{showtag_value_1}次)，使已激活的【叙拉古】层数+4（每回合至多叠加16层），【奇迹】层数+2（每回合至多叠加8层）","params":{"bond":"siracusaShip","multiplier":4.0,"max_layer":16.0,"conditionkey":"character_target_inboard"}},{"id":"garrison_236_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_REFRESH_CNT_MULTIPLIER_BOND_LAYER","text":"<休整期结束时>本回合每进行过1次刷新(已刷新{showtag_value_1}次)，使已激活的【奇迹】层数+2（每回合至多叠加8层）","params":{"bond":"miraShip","multiplier":2.0,"max_layer":8.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_171_bldsk","charId":"char_171_bldsk","name":"华法琳","tier":4,"stars":5,"profession":"医疗","branch":"医师","position":"RANGED","category":"preset","avatar":"./assets/people/char_171_bldsk.svg","aliases":["ff0","ffo","血先生","warfarin"],"roles":["special_grant"],"states":{"initial":{"slots":2,"bonds":["skillfulShip","docShip"],"traits":[{"id":"garrison_122_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗开始时>使身前一格干员获得特质“<开启技能时>使自身已激活的盟约层数+1（每回合至多叠加7层）”","params":{"give_garrison_id":"garrison_143_a","garrison_key":"garrison_122_a","garrison_executed_on_start":1.0},"recipientTrait":{"id":"garrison_143_a","effectType":"ADD_BOND","text":"开启技能时 使自身已激活的盟约层数+1（每回合至多叠加7层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","max_add_count_per_battle":7.0,"bond_add_count":1.0,"garrison_key":"garrison_143_a"}}}]},"elite":{"slots":2,"bonds":["skillfulShip","docShip"],"traits":[{"id":"garrison_122_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗开始时>使身前一格干员获得特质“<开启技能时>使自身已激活的盟约层数+2（每回合至多叠加14层）”","params":{"give_garrison_id":"garrison_143_b","garrison_key":"garrison_122_b","garrison_executed_on_start":1.0},"recipientTrait":{"id":"garrison_143_b","effectType":"ADD_BOND","text":"开启技能时 使自身已激活的盟约层数+2（每回合至多叠加14层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","max_add_count_per_battle":14.0,"bond_add_count":2.0,"garrison_key":"garrison_143_b"}}}]}}},{"id":"char_341_sntlla","charId":"char_341_sntlla","name":"寒檀","tier":4,"stars":5,"profession":"术师","branch":"扩散术师","position":"RANGED","category":"preset","avatar":"./assets/people/char_341_sntlla.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["visiShip"],"traits":[{"id":"garrison_166_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时><休整期开始时>使已激活的【远见】层数+3","params":{"bond":"visiShip","count":3.0,"conditionkey":"character_target_inboard"}},{"id":"garrison_212_a","trigger":"SERVER_PREP_START","effectType":"SERVER_ADD_BOND","text":"<休整期开始时>使已激活的【远见】层数+3","params":{"bond":"visiShip","count":3.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["visiShip"],"traits":[{"id":"garrison_166_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时><休整期开始时>使已激活的【远见】层数+6","params":{"bond":"visiShip","count":6.0,"conditionkey":"character_target_inboard"}},{"id":"garrison_212_b","trigger":"SERVER_PREP_START","effectType":"SERVER_ADD_BOND","text":"<休整期开始时>使已激活的【远见】层数+6","params":{"bond":"visiShip","count":6.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_1016_agoat2","charId":"char_1016_agoat2","name":"纯烬艾雅法拉","tier":5,"stars":6,"profession":"医疗","branch":"行医","position":"RANGED","category":"slot","avatar":"./assets/people/char_1016_agoat2.svg","aliases":["奶羊","纯烬","eyja"],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["docShip","lethaniaShip","visiShip"],"traits":[{"id":"garrison_10_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【莱塔尼亚】【聚合】层数+2（每场战斗至多叠加20层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_10_a","garrison_event_key":"gar_event_enemykilled_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"lethaniaShip,docShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":20.0,"kill_count":1.0,"at_root":1.0}}]},"elite":{"slots":2,"bonds":["docShip","lethaniaShip","visiShip"],"traits":[{"id":"garrison_10_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【莱塔尼亚】【聚合】层数+4（每场战斗至多叠加40层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_10_b","garrison_event_key":"gar_event_enemykilled_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"lethaniaShip,docShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":40.0,"kill_count":1.0,"at_root":1.0}}]}}},{"id":"char_1051_headb2","charId":"char_1051_headb2","name":"怒潮凛冬","tier":5,"stars":6,"profession":"近卫","branch":"撼地者","position":"MELEE","category":"slot","avatar":"./assets/people/char_1051_headb2.svg","aliases":["异凛","凛冬"],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["ursusShip","miraShip"],"traits":[{"id":"garrison_189_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【乌萨斯】【奇迹】每叠加10层，本干员技力自然回复速度+0.1/秒，攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","garrison_key":"garrison_189_a","divide_num":10.0,"bond_id":"ursusShip,miraShip","atk":0.01,"sp_recovery_per_sec":0.1}}]},"elite":{"slots":2,"bonds":["ursusShip","miraShip"],"traits":[{"id":"garrison_189_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【乌萨斯】【奇迹】每叠加10层，本干员技力自然回复速度+0.2/秒，攻击力+2%","params":{"key":"act1autochess_gar_eff_attrByBond","garrison_key":"garrison_189_b","divide_num":10.0,"bond_id":"ursusShip,miraShip","atk":0.02,"sp_recovery_per_sec":0.2}}]}}},{"id":"char_4009_irene","charId":"char_4009_irene","name":"艾丽妮","tier":5,"stars":6,"profession":"近卫","branch":"剑豪","position":"MELEE","category":"slot","avatar":"./assets/people/char_4009_irene.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["iberiaShip","soloShip"],"traits":[{"id":"garrison_167_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【伊比利亚】每叠加2层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":2.0,"bond_id":"iberiaShip","atk":0.01,"garrison_key":"garrison_167_a"}}]},"elite":{"slots":2,"bonds":["iberiaShip","soloShip"],"traits":[{"id":"garrison_167_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【伊比利亚】每叠加1层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":1.0,"bond_id":"iberiaShip","atk":0.01,"garrison_key":"garrison_167_b"}}]}}},{"id":"char_293_thorns","charId":"char_293_thorns","name":"棘刺","tier":5,"stars":6,"profession":"近卫","branch":"领主","position":"MELEE","category":"slot","avatar":"./assets/people/char_293_thorns.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["iberiaShip","arcaneShip"],"traits":[{"id":"garrison_32_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_BOARD_SELL_PRICE","text":"<休整期结束时>使已激活的【伊比利亚】【奥术】叠加等同于场上所有干员售出价格的层数（每回合至多叠加16层）","params":{"bond":"iberiaShip,arcaneShip","multi":1.0,"max":16.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["iberiaShip","arcaneShip"],"traits":[{"id":"garrison_32_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_BOARD_SELL_PRICE","text":"<休整期结束时>使已激活的【伊比利亚】【奥术】叠加等同于场上所有干员售出价格2倍的层数（每回合至多叠加32层）","params":{"bond":"iberiaShip,arcaneShip","multi":2.0,"max":32.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_2025_shu","charId":"char_2025_shu","name":"黍","tier":5,"stars":6,"profession":"重装","branch":"守护者","position":"MELEE","category":"slot","avatar":"./assets/people/char_2025_shu.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["yanShip","visiShip"],"traits":[{"id":"garrison_202_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【炎】层数+8，【远见】层数+4","params":{"bond":"yanShip","count":8.0}},{"id":"garrison_216_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【远见】层数+4","params":{"bond":"visiShip","count":4.0}}]},"elite":{"slots":2,"bonds":["yanShip","visiShip"],"traits":[{"id":"garrison_202_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【炎】层数+16，【远见】层数+8","params":{"bond":"yanShip","count":16.0}},{"id":"garrison_216_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【远见】层数+8","params":{"bond":"visiShip","count":8.0}}]}}},{"id":"char_4058_pepe","charId":"char_4058_pepe","name":"佩佩","tier":5,"stars":6,"profession":"近卫","branch":"撼地者","position":"MELEE","category":"slot","avatar":"./assets/people/char_4058_pepe.svg","aliases":["pepe","猫猫"],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["sargonShip","skillfulShip"],"traits":[{"id":"garrison_49_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格每有一名敌人或干员进入沉睡或眩晕时使自身及身后一格干员已激活的盟约层数+1（每回合至多叠加9层）","params":{"key":"act2autochess_gar_event_allyenemy_sleepstun_inrange","garrison_key":"garrison_49_a","garrison_event_key":"gar_event_allyenemy_sleepstun_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":9.0,"range_id":"x-4"}},{"id":"garrison_237_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格每有一名敌人或干员进入沉睡或眩晕时使身后一格干员已激活的盟约层数+1（每回合至多叠加9层）","params":{"key":"act2autochess_gar_event_allyenemy_sleepstun_inrange","garrison_key":"garrison_237_a","garrison_event_key":"gar_event_allyenemy_sleepstun_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_allinrange","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":9.0,"range_id":"x-4","bond_range_id":"b-4"}}]},"elite":{"slots":2,"bonds":["sargonShip","skillfulShip"],"traits":[{"id":"garrison_49_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格每有一名敌人或干员进入沉睡或眩晕时使自身及身后一格干员已激活的盟约层数+2（每回合至多叠加18层）","params":{"key":"act2autochess_gar_event_allyenemy_sleepstun_inrange","garrison_key":"garrison_49_b","garrison_event_key":"gar_event_allyenemy_sleepstun_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":18.0,"range_id":"x-4"}},{"id":"garrison_237_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格每有一名敌人或干员进入沉睡或眩晕时使自身及身后一格干员已激活的盟约层数+2（每回合至多叠加18层）","params":{"key":"act2autochess_gar_event_allyenemy_sleepstun_inrange","garrison_key":"garrison_237_b","garrison_event_key":"gar_event_allyenemy_sleepstun_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_allinrange","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":18.0,"range_id":"x-4","bond_range_id":"b-4"}}]}}},{"id":"char_1046_sbell2","charId":"char_1046_sbell2","name":"圣聆初雪","tier":5,"stars":6,"profession":"术师","branch":"阵法术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_1046_sbell2.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["kjeragShip","arcaneShip"],"traits":[{"id":"garrison_155_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人陷入冻结自身回复1点技力，并使已激活的【谢拉格】层数+1（每回合至多叠加24层）","params":{"key":"act1autochess_gar_event_enemy_abflag_inrange","garrison_event_key":"gar_event_enemy_abflag_inrange","garrison_key":"garrison_155_a","check_ab_flag":16.0,"prob":1.0,"garrison_type":"garrison_trigger_buff","garrison_trigger_buff_key":"act3autochess_gar_effect_addsp_inrange","garrison_trigger_buff_garrison_key":"garrison_154_a"}},{"id":"garrison_154_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"自身获得1点sp","params":{"key":"act3autochess_gar_effect_addsp_inrange","range_id":"0-1","garrison_key":"garrison_154_a","sp":1.0}},{"id":"garrison_229_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人进入冻结使已激活的【谢拉格】层数+1（每回合至多叠加24层）","params":{"key":"act1autochess_gar_event_enemy_abflag_inrange","garrison_event_key":"gar_event_enemy_abflag_inrange","check_ab_flag":16.0,"prob":1.0,"garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"kjeragShip","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":24.0,"garrison_key":"garrison_229_a","at_root":1.0}}]},"elite":{"slots":2,"bonds":["kjeragShip","arcaneShip"],"traits":[{"id":"garrison_155_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人冻结自身回复2点技力，并使已激活的【谢拉格】层数+2（每回合至多叠加48层）","params":{"key":"act1autochess_gar_event_enemy_abflag_inrange","garrison_event_key":"gar_event_enemy_abflag_inrange","garrison_key":"garrison_155_b","check_ab_flag":16.0,"prob":1.0,"garrison_type":"garrison_trigger_buff","garrison_trigger_buff_key":"act3autochess_gar_effect_addsp_inrange","garrison_trigger_buff_garrison_key":"garrison_154_b"}},{"id":"garrison_154_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"自身获得2点sp","params":{"key":"act3autochess_gar_effect_addsp_inrange","range_id":"0-1","garrison_key":"garrison_154_b","sp":2.0}},{"id":"garrison_229_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人进入冻结使已激活的【谢拉格】层数+2（每回合至多叠加48层）","params":{"key":"act1autochess_gar_event_enemy_abflag_inrange","garrison_event_key":"gar_event_enemy_abflag_inrange","check_ab_flag":16.0,"prob":1.0,"garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"kjeragShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":48.0,"garrison_key":"garrison_229_b","at_root":1.0}}]}}},{"id":"char_1045_svash2","charId":"char_1045_svash2","name":"凛御银灰","tier":5,"stars":6,"profession":"先锋","branch":"策士","position":"MELEE","category":"slot","avatar":"./assets/people/char_1045_svash2.svg","aliases":["异银","银灰","金银灰","silverash"],"roles":["cap_mult"],"states":{"initial":{"slots":2,"bonds":["kjeragShip","skillfulShip","investShip"],"traits":[{"id":"garrison_226_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>自身及身前一格【谢拉格】【灵巧】干员每场战斗的叠层上限+75%","params":{"key":"act3autochess_gar_event_battlestart","garrison_key":"garrison_226_a","garrison_event_key":"gar_event_battlestart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_227_a","garrison_trigger_buff_key":"act3autochess_gar_effect_bondstackmax","garrison_executed_on_start":1.0}},{"id":"garrison_227_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>自身及身前一格【谢拉格】【灵巧】干员每场战斗的叠层上限+75%","params":{"key":"act3autochess_gar_effect_bondstackmax","max_factor":0.75,"range_id":"1-1","garrison_key":"garrison_227_a","filter_bond_ids":"kjeragShip,skillfulShip","conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["kjeragShip","skillfulShip","investShip"],"traits":[{"id":"garrison_226_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>自身及身前一格【谢拉格】【灵巧】干员每场战斗的叠层上限+150%","params":{"key":"act3autochess_gar_event_battlestart","garrison_key":"garrison_226_b","garrison_event_key":"gar_event_battlestart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_228_b","garrison_trigger_buff_key":"act3autochess_gar_effect_bondstackmax","garrison_executed_on_start":1.0}},{"id":"garrison_228_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>自身及身前一格【谢拉格】【灵巧】干员每场战斗的叠层上限+150%","params":{"key":"act3autochess_gar_effect_bondstackmax","max_factor":1.5,"range_id":"1-1","garrison_key":"garrison_228_b","filter_bond_ids":"kjeragShip,skillfulShip","conditionkey":"character_target_inboard"}}]}}},{"id":"char_474_glady","charId":"char_474_glady","name":"歌蕾蒂娅","tier":5,"stars":6,"profession":"特种","branch":"钩索师","position":"MELEE","category":"preset","avatar":"./assets/people/char_474_glady.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["egirShip"],"traits":[{"id":"garrison_61_a","trigger":"SERVER_PREP_START","effectType":"SERVER_POOL_CHAR","text":"<进入休整期时>若同一行有3名干员，获得1个幽灵鲨、安哲拉、深巡或斯卡蒂","params":{"count":1.0,"pool":"pool_chess_glady","conditionkey":"character_same_row","check_count":3.0}}]},"elite":{"slots":2,"bonds":["egirShip"],"traits":[{"id":"garrison_61_b","trigger":"SERVER_PREP_START","effectType":"SERVER_POOL_CHAR","text":"<进入休整期时>获得1个幽灵鲨、安哲拉、深巡或斯卡蒂","params":{"count":1.0,"pool":"pool_chess_glady","conditionkey":"character_target_inboard"}}]}}},{"id":"char_4145_ulpia","charId":"char_4145_ulpia","name":"乌尔比安","tier":5,"stars":6,"profession":"近卫","branch":"重剑手","position":"MELEE","category":"slot","avatar":"./assets/people/char_4145_ulpia.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["egirShip"],"traits":[{"id":"garrison_63_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>部署时【阿戈尔】盟约每叠加20层，使自身及周围四格的干员攻击力+1%，持续30秒","params":{"key":"act2autochess_gar_event_onstart","garrison_key":"garrison_63_a","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_key":"act3autochess_gar_effect_attrbybond_inrange","garrison_trigger_buff_garrison_key":"garrison_144_a"}},{"id":"garrison_144_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"【阿戈尔】盟约每叠加20层，使自身及周围四格的干员攻击力+1%，持续30秒","params":{"key":"act3autochess_gar_effect_attrbybond_inrange","bond_id":"egirShip","denominator":20.0,"use_global_range":0.0,"attr_duration":30.0,"range_id":"x-5","atk_base":0.01,"garrison_key":"garrison_144_a"}}]},"elite":{"slots":2,"bonds":["egirShip"],"traits":[{"id":"garrison_63_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>部署时【阿戈尔】盟约每叠加10层，使自身及周围四格的干员攻击力+1%，持续30秒","params":{"key":"act2autochess_gar_event_onstart","garrison_key":"garrison_63_b","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_key":"act3autochess_gar_effect_attrbybond_inrange","garrison_trigger_buff_garrison_key":"garrison_144_b"}},{"id":"garrison_144_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"【阿戈尔】盟约每叠加10层，使自身及周围四格的干员攻击力+1%，持续30秒","params":{"key":"act3autochess_gar_effect_attrbybond_inrange","bond_id":"egirShip","denominator":10.0,"use_global_range":0.0,"attr_duration":30.0,"garrison_key":"garrison_144_b","atk_base":0.01,"range_id":"x-5"}}]}}},{"id":"char_4098_vvana","charId":"char_4098_vvana","name":"薇薇安娜","tier":5,"stars":6,"profession":"近卫","branch":"术战者","position":"MELEE","category":"slot","avatar":"./assets/people/char_4098_vvana.svg","aliases":["vvan","小鹿","烛骑士","viviana"],"roles":["cap_add"],"states":{"initial":{"slots":2,"bonds":["lethaniaShip","kazimierzShip","arcaneShip"],"traits":[{"id":"garrison_152_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>场上其他与自身拥有相同盟约的干员在本回合战斗期的叠层上限+7","params":{"key":"act3autochess_gar_event_battlestart","garrison_key":"garrison_152_a","garrison_event_key":"gar_event_battlestart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_key":"act3autochess_gar_effect_bondstackmax","garrison_trigger_buff_garrison_key":"garrison_156_a","garrison_executed_on_start":1.0}},{"id":"garrison_156_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>场上其他与自身拥有相同盟约的干员在本回合战斗期的叠层上限+7","params":{"key":"act3autochess_gar_effect_bondstackmax","max_add":7.0,"use_global_range":1.0,"garrison_key":"garrison_156_a","filter_bond_by_self":1.0}}]},"elite":{"slots":2,"bonds":["lethaniaShip","kazimierzShip","arcaneShip"],"traits":[{"id":"garrison_152_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>场上其他与自身拥有相同盟约的干员在本回合战斗期的叠层上限+14","params":{"key":"act3autochess_gar_event_battlestart","garrison_key":"garrison_152_b","garrison_event_key":"gar_event_battlestart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_key":"act3autochess_gar_effect_bondstackmax","garrison_trigger_buff_garrison_key":"garrison_156_b","garrison_executed_on_start":1.0}},{"id":"garrison_156_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>场上其他与自身拥有相同盟约的干员在本回合战斗期的叠层上限+14","params":{"key":"act3autochess_gar_effect_bondstackmax","max_add":14.0,"use_global_range":1.0,"garrison_key":"garrison_156_b","filter_bond_by_self":1.0}}]}}},{"id":"char_358_lisa","charId":"char_358_lisa","name":"铃兰","tier":5,"stars":6,"profession":"辅助","branch":"凝滞师","position":"RANGED","category":"slot","avatar":"./assets/people/char_358_lisa.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["siracusaShip","docShip"],"traits":[{"id":"garrison_77_a","trigger":"SERVER_PREP_START","effectType":"SERVER_TRIGGER_ANOTHER","text":"<进入休整期时>触发身前一格的其他干员的“获得时”类效果","params":{"scope":"front","event":"SERVER_GAIN","conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["siracusaShip","docShip"],"traits":[{"id":"garrison_77_b","trigger":"SERVER_PREP_START","effectType":"SERVER_TRIGGER_FRONT_COUNT","text":"<进入休整期时>触发身前两格的其他干员的“获得时”类效果","params":{"event":"SERVER_GAIN","count":2.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4037_demetr","charId":"char_4037_demetr","name":"贝洛内","tier":5,"stars":6,"profession":"近卫","branch":"斗士","position":"MELEE","category":"slot","avatar":"./assets/people/char_4037_demetr.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["siracusaShip","raidShip"],"traits":[{"id":"garrison_78_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【叙拉古】【突袭】每叠加2层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":2.0,"bond_id":"siracusaShip,raidShip","atk":0.01,"garrison_key":"garrison_78_a"}}]},"elite":{"slots":2,"bonds":["siracusaShip","raidShip"],"traits":[{"id":"garrison_78_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【叙拉古】【突袭】每叠加2层，本干员攻击力+2%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":2.0,"bond_id":"siracusaShip,raidShip","atk":0.02,"garrison_key":"garrison_78_b"}}]}}},{"id":"char_1019_siege2","charId":"char_1019_siege2","name":"维娜·维多利亚","tier":5,"stars":6,"profession":"近卫","branch":"术战者","position":"MELEE","category":"slot","avatar":"./assets/people/char_1019_siege2.svg","aliases":["异推","推王","维娜"],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["victoriaShip","miraShip"],"traits":[{"id":"garrison_86_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>场上每有一名不同阶的【维多利亚】干员，使已激活的【维多利亚】【奇迹】层数+2","params":{"add_method":"same_bond_diff_lv","bond":"victoriaShip,miraShip","multi":2.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["victoriaShip","miraShip"],"traits":[{"id":"garrison_86_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>场上每有一名不同阶的【维多利亚】干员，使已激活的【维多利亚】【奇迹】层数+4","params":{"add_method":"same_bond_diff_lv","bond":"victoriaShip,miraShip","multi":4.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_391_rosmon","charId":"char_391_rosmon","name":"迷迭香","tier":5,"stars":6,"profession":"狙击","branch":"投掷手","position":"RANGED","category":"slot","avatar":"./assets/people/char_391_rosmon.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["preciShip","deputShip"],"traits":[{"id":"garrison_94_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【精准】【助力】层数+10","params":{"bond":"preciShip,deputShip","count":10.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["preciShip","deputShip"],"traits":[{"id":"garrison_94_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【精准】【助力】层数+20","params":{"bond":"preciShip,deputShip","count":20.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4010_etlchi","charId":"char_4010_etlchi","name":"隐德来希","tier":5,"stars":6,"profession":"近卫","branch":"收割者","position":"MELEE","category":"slot","avatar":"./assets/people/char_4010_etlchi.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["skillfulShip","indomShip"],"traits":[{"id":"garrison_243_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_CHESS_ALL","text":"<休整期结束时>使自身已激活的盟约层数+12","params":{"count":12.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["skillfulShip","indomShip"],"traits":[{"id":"garrison_243_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_CHESS_ALL","text":"<休整期结束时>使自身已激活的盟约层数+24","params":{"count":24.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_202_demkni","charId":"char_202_demkni","name":"塞雷娅","tier":5,"stars":6,"profession":"重装","branch":"守护者","position":"MELEE","category":"slot","avatar":"./assets/people/char_202_demkni.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["steadShip","emptyShip"],"traits":[{"id":"garrison_112_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_FRONT_SAME_EFFECT_PREP_FIN","text":"身前一格干员若为“休整期结束时”特质，本干员的特质与其相同","params":{"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["steadShip","emptyShip"],"traits":[{"id":"garrison_112_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_FRONT_SAME_EFFECT_PREP_FIN","text":"身前一格干员若为“休整期结束时”特质，本干员的特质与其相同","params":{"conditionkey":"character_target_inboard"}}]}}},{"id":"char_1047_halo2","charId":"char_1047_halo2","name":"溯光星源","tier":5,"stars":6,"profession":"辅助","branch":"凝滞师","position":"RANGED","category":"preset","avatar":"./assets/people/char_1047_halo2.svg","aliases":["异星","星源"],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["arcaneShip","swiftShip"],"traits":[{"id":"garrison_121_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_ROUND_COIN_COST","text":"<休整期结束时>本回合每消耗3资金(已消耗{showtag_value_1}资金)，使已激活的【奥术】层数+2（每回合至多叠加18层）","params":{"layer":2.0,"bond":"arcaneShip","count":3.0,"max":18.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["arcaneShip","swiftShip"],"traits":[{"id":"garrison_121_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_ROUND_COIN_COST","text":"<休整期结束时>本回合每消耗3资金(已消耗{showtag_value_1}资金)，使已激活的【奥术】层数+4（每回合至多叠加36层）","params":{"layer":4.0,"bond":"arcaneShip","count":3.0,"max":36.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_322_lmlee","charId":"char_322_lmlee","name":"老鲤","tier":5,"stars":6,"profession":"特种","branch":"行商","position":"MELEE","category":"slot","avatar":"./assets/people/char_322_lmlee.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["investShip","yanShip"],"traits":[{"id":"garrison_40_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ONCE_GOLD","text":"<休整期结束时>使下个休整期额外获得1资金（此特质在整备区也生效）","params":{"count":1.0}}]},"elite":{"slots":2,"bonds":["investShip","yanShip"],"traits":[{"id":"garrison_40_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ONCE_GOLD","text":"<休整期结束时>使下个休整期额外获得2资金（此特质在整备区也生效）","params":{"count":2.0}}]}}},{"id":"char_4179_monstr","charId":"char_4179_monstr","name":"Mon3tr","tier":5,"stars":6,"profession":"医疗","branch":"链愈师","position":"RANGED","category":"slot","avatar":"./assets/people/char_4179_monstr.svg","aliases":["m3","monstr","重构体"],"roles":["cap_mult"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[{"id":"garrison_153_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格干员每场战斗的叠层上限+30%","params":{"key":"act3autochess_gar_event_battlestart","garrison_key":"garrison_153_a","garrison_event_key":"gar_event_battlestart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_157_a","garrison_trigger_buff_key":"act3autochess_gar_effect_bondstackmax","garrison_executed_on_start":1.0}},{"id":"garrison_157_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格干员每场战斗的叠层上限+30%","params":{"key":"act3autochess_gar_effect_bondstackmax","max_factor":0.3,"range_id":"x-4","garrison_key":"garrison_157_a","conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[{"id":"garrison_153_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格干员每场战斗的叠层上限+60%","params":{"key":"act3autochess_gar_event_battlestart","garrison_key":"garrison_153_b","garrison_event_key":"gar_event_battlestart","garrison_type":"garrison_trigger_buff","garrison_trigger_buff_garrison_key":"garrison_157_b","garrison_trigger_buff_key":"act3autochess_gar_effect_bondstackmax","garrison_executed_on_start":1.0}},{"id":"garrison_157_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>周围八格干员每场战斗的叠层上限+60%","params":{"key":"act3autochess_gar_effect_bondstackmax","max_factor":0.6,"range_id":"x-4","garrison_key":"garrison_157_b","conditionkey":"character_target_inboard"}}]}}},{"id":"char_4228_closur","charId":"char_4228_closur","name":"可露希尔","tier":5,"stars":6,"profession":"先锋","branch":"战术家","position":"RANGED","category":"slot","avatar":"./assets/people/char_4228_closur.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["investShip"],"traits":[{"id":"garrison_125_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>本回合每获得过一名干员，使已激活的【投资人】层数+2(已获得{showtag_value_1}名)（每回合至多叠加16层）","params":{"add_method":"round_gain_char","bond":"investShip","multi":2.0,"max":16.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["investShip"],"traits":[{"id":"garrison_125_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>本回合每获得过一名干员，使已激活的【投资人】层数+4(已获得{showtag_value_1}名)（每回合至多叠加32层）","params":{"add_method":"round_gain_char","bond":"investShip","multi":4.0,"max":32.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_618_acrbot","charId":"char_618_acrbot","name":"“暴躁铁皮”","tier":5,"stars":6,"profession":"重装","branch":"不屈者","position":"MELEE","category":"special","avatar":"./assets/people/char_618_acrbot.svg","aliases":["铁皮","机甲","森蚺机甲"],"roles":["member"],"states":{"initial":{"slots":4,"bonds":["emptyShip"],"traits":[{"id":"garrison_195_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击力和生命上限+60%","params":{"atk":1.6,"max_hp":1.6,"garrison_key":"garrison_195_a"}}]},"elite":{"slots":6,"bonds":["emptyShip"],"traits":[{"id":"garrison_195_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>攻击力和生命上限+120%","params":{"atk":2.2,"max_hp":2.2,"garrison_key":"garrison_195_b"}}]}}},{"id":"char_4055_bgsnow","charId":"char_4055_bgsnow","name":"鸿雪","tier":5,"stars":6,"profession":"狙击","branch":"重射手","position":"RANGED","category":"slot","avatar":"./assets/people/char_4055_bgsnow.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["sargonShip","preciShip"],"traits":[{"id":"garrison_47_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使已激活的【萨尔贡】【精准】层数+4（每回合至多叠加16层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"sargonShip,preciShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":16.0,"garrison_key":"garrison_47_a"}}]},"elite":{"slots":2,"bonds":["sargonShip","preciShip"],"traits":[{"id":"garrison_47_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每次开启技能时使已激活的【萨尔贡】【精准】层数+8（每回合至多叠加32层）","params":{"key":"act1autochess_gar_event_useskill","garrison_event_key":"gar_event_useskill","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"sargonShip,preciShip","bond_add_type":"by_count","bond_add_count":8.0,"max_add_count_per_battle":32.0,"garrison_key":"garrison_47_b"}}]}}},{"id":"char_420_flamtl","charId":"char_420_flamtl","name":"焰尾","tier":5,"stars":6,"profession":"先锋","branch":"尖兵","position":"MELEE","category":"slot","avatar":"./assets/people/char_420_flamtl.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["kazimierzShip","swiftShip"],"traits":[{"id":"garrison_100_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>整备区每有一名干员，使已激活的【卡西米尔】层数+2，【迅捷】层数+1","params":{"add_method":"hand_count","bond":"kazimierzShip","multi":2.0,"conditionkey":"character_target_inboard"}},{"id":"garrison_242_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>整备区每有一名干员，使已激活的【迅捷】层数+1","params":{"add_method":"hand_count","bond":"swiftShip","multi":1.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["kazimierzShip","swiftShip"],"traits":[{"id":"garrison_100_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>整备区每有一名干员，使已激活的【卡西米尔】层数+4，【迅捷】层数+2","params":{"add_method":"hand_count","bond":"kazimierzShip","multi":4.0,"conditionkey":"character_target_inboard"}},{"id":"garrison_242_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>整备区每有一名干员，使已激活的【迅捷】层数+2","params":{"add_method":"hand_count","bond":"swiftShip","multi":2.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4244_tocka","charId":"char_4244_tocka","name":"冻河","tier":5,"stars":6,"profession":"辅助","branch":"游击手","position":"RANGED","category":"slot","avatar":"./assets/people/char_4244_tocka.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["ursusShip","swiftShip"],"traits":[{"id":"garrison_190_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【乌萨斯】层数+1（每场战斗至多叠加16层），【迅捷】层数+1（每场战斗至多叠加8层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_190_a","garrison_event_key":"gar_event_enemykilled_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"ursusShip","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":16.0,"kill_count":2.0,"at_root":1.0}},{"id":"garrison_246_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【迅捷】层数+1（每场战斗至多叠加8层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_246_a","garrison_event_key":"gar_event_enemykilled_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"swiftShip","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":8.0,"kill_count":2.0,"at_root":1.0}}]},"elite":{"slots":2,"bonds":["ursusShip","swiftShip"],"traits":[{"id":"garrison_190_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【乌萨斯】层数+2（每场战斗至多叠加32层），【迅捷】层数+2（每场战斗至多叠加16层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_190_b","garrison_event_key":"gar_event_enemykilled_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"ursusShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":32.0,"kill_count":2.0,"at_root":1.0}},{"id":"garrison_246_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【迅捷】层数+2（每场战斗至多叠加16层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_246_b","garrison_event_key":"gar_event_enemykilled_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"swiftShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":16.0,"kill_count":2.0,"at_root":1.0}}]}}},{"id":"char_1037_amiya3","charId":"char_1037_amiya3","name":"阿米娅（医疗）","tier":5,"stars":5,"profession":"医疗","branch":"咒愈师","position":"RANGED","category":"preset","avatar":"./assets/people/char_1037_amiya3.svg","aliases":["amy","阿米娅","奶兔","医疗兔","amiya"],"roles":["special_extra"],"states":{"initial":{"slots":2,"bonds":["miraShip"],"traits":[{"id":"garrison_114_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>身前一格干员提升盟约层数时，每次提升的层数额外+1（不受叠层上限影响）","params":{"give_garrison_id":"garrison_235_a","garrison_key":"garrison_114_a"},"recipientTrait":{"id":"garrison_235_a","effectType":"ADD_BOND","text":"通过卫戍能力或装备提升盟约层数时，每次提升的层数额外+1（不受叠层上限影响）","params":{"key":"act3autochess_gar_effect_ex_bond_cnt","garrison_key":"garrison_235_a","extra_cnt":1.0}}}]},"elite":{"slots":2,"bonds":["miraShip"],"traits":[{"id":"garrison_114_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>身前一格干员提升盟约层数时，每次提升的层数额外+2（不受叠层上限影响）","params":{"give_garrison_id":"garrison_235_b","garrison_key":"garrison_114_b"},"recipientTrait":{"id":"garrison_235_b","effectType":"ADD_BOND","text":"通过卫戍能力或装备提升盟约层数时，每次提升的层数额外+2（不受叠层上限影响）","params":{"key":"act3autochess_gar_effect_ex_bond_cnt","garrison_key":"garrison_235_b","extra_cnt":2.0}}}]}}},{"id":"char_1039_thorn2","charId":"char_1039_thorn2","name":"引星棘刺","tier":6,"stars":6,"profession":"特种","branch":"炼金师","position":"RANGED","category":"slot","avatar":"./assets/people/char_1039_thorn2.svg","aliases":["异棘","棘刺"],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["iberiaShip","swiftShip"],"traits":[{"id":"garrison_33_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【伊比利亚】【迅捷】层数+16","params":{"bond":"iberiaShip,swiftShip","count":16.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["iberiaShip","swiftShip"],"traits":[{"id":"garrison_33_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的【伊比利亚】【迅捷】层数+32","params":{"bond":"iberiaShip,swiftShip","count":32.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_1040_blaze2","charId":"char_1040_blaze2","name":"烛煌","tier":6,"stars":6,"profession":"术师","branch":"本源术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_1040_blaze2.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["yanShip","victoriaShip","swiftShip"],"traits":[{"id":"garrison_41_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人触发元素损伤爆发使已激活的【炎】【维多利亚】层数+1（每回合至多叠加12层）","params":{"key":"act3autochess_gar_event_enemy_epbreak_inrange","at_root":1.0,"garrison_event_key":"gar_event_enemy_epbreak_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"yanShip,victoriaShip","bond_add_type":"by_count","bond_add_count":1.0,"max_add_count_per_battle":12.0,"garrison_key":"garrison_41_a"}}]},"elite":{"slots":2,"bonds":["yanShip","victoriaShip","swiftShip"],"traits":[{"id":"garrison_41_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人触发元素损伤爆发使已激活的【炎】【维多利亚】层数+2（每回合至多叠加24层）","params":{"key":"act3autochess_gar_event_enemy_epbreak_inrange","at_root":1.0,"garrison_event_key":"gar_event_enemy_epbreak_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"yanShip,victoriaShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":24.0,"garrison_key":"garrison_41_b"}}]}}},{"id":"char_1012_skadi2","charId":"char_1012_skadi2","name":"浊心斯卡蒂","tier":6,"stars":6,"profession":"辅助","branch":"吟游者","position":"RANGED","category":"slot","avatar":"./assets/people/char_1012_skadi2.svg","aliases":["红蒂","skadi"],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["egirShip","docShip"],"traits":[{"id":"garrison_64_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名我方干员部署使已激活的【阿戈尔】层数+2（每场战斗至多叠加20层）","params":{"key":"act3autochess_gar_event_onstart_inrange","at_root":1.0,"garrison_event_key":"gar_event_onstart_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"egirShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":20.0,"garrison_key":"garrison_64_a"}}]},"elite":{"slots":2,"bonds":["egirShip","docShip"],"traits":[{"id":"garrison_64_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名我方干员部署使已激活的【阿戈尔】层数+4（每场战斗至多叠加40层）","params":{"key":"act3autochess_gar_event_onstart_inrange","at_root":1.0,"garrison_event_key":"gar_event_onstart_inrange","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"egirShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":40.0,"garrison_key":"garrison_64_b"}}]}}},{"id":"char_4231_clemnt","charId":"char_4231_clemnt","name":"克莱门莎","tier":6,"stars":6,"profession":"近卫","branch":"本源近卫","position":"MELEE","category":"slot","avatar":"./assets/people/char_4231_clemnt.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["egirShip"],"traits":[{"id":"garrison_65_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗开始时>【阿戈尔】盟约每叠加20层，使场上所有敌人侵蚀损伤冷却恢复速度+1%","params":{"key":"act3autochess_gar_effect_block_eprecoverspeed_inrange","bond_id":"egirShip","denominator":20.0,"ep_break_recover_speed_base":0.01,"use_global_range":1.0,"at_root":1.0,"ep_type":"WATER","garrison_executed_on_start":1.0,"garrison_key":"garrison_65_a"}}]},"elite":{"slots":2,"bonds":["egirShip"],"traits":[{"id":"garrison_65_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗开始时>【阿戈尔】盟约每叠加10层，使场上所有敌人侵蚀损伤冷却恢复速度+1%","params":{"key":"act3autochess_gar_effect_block_eprecoverspeed_inrange","bond_id":"egirShip","denominator":10.0,"ep_break_recover_speed_base":0.01,"use_global_range":1.0,"at_root":1.0,"ep_type":"WATER","garrison_executed_on_start":1.0,"garrison_key":"garrison_65_b"}}]}}},{"id":"char_1014_nearl2","charId":"char_1014_nearl2","name":"耀骑士临光","tier":6,"stars":6,"profession":"近卫","branch":"无畏者","position":"MELEE","category":"slot","avatar":"./assets/people/char_1014_nearl2.svg","aliases":["耀光","临光","nearl"],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["kazimierzShip","raidShip"],"traits":[{"id":"garrison_58_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>被击倒时召唤整备区最右侧的【卡西米尔】【突袭】干员上场，并使自身及被召唤干员已激活的盟约层数+6（每名干员每回合至多叠加12层）","params":{"key":"act3autochess_gar_effect_switchhand_triggergar","garrison_key":"garrison_58_a","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":6.0,"max_add_count_per_battle":12.0,"switch_bond_id":"kazimierzShip,raidShip"}}]},"elite":{"slots":2,"bonds":["kazimierzShip","raidShip"],"traits":[{"id":"garrison_58_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>被击倒时召唤整备区最右侧的【卡西米尔】【突袭】干员上场，并使自身及被召唤干员已激活的盟约层数+12（每名干员每回合至多叠加24层）","params":{"key":"act3autochess_gar_effect_switchhand_triggergar","garrison_key":"garrison_58_b","switch_bond_id":"kazimierzShip,raidShip","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":12.0,"max_add_count_per_battle":24.0}}]}}},{"id":"char_1038_whitw2","charId":"char_1038_whitw2","name":"荒芜拉普兰德","tier":6,"stars":6,"profession":"术师","branch":"驭械术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_1038_whitw2.svg","aliases":["异拉","拉普兰德","拉狗","lappland"],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["siracusaShip","arcaneShip"],"traits":[{"id":"garrison_79_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>每击倒一名敌人使已激活的【叙拉古】层数+2（每场战斗至多叠加20层）\n（晋升为精锐状态时，使所有【叙拉古】干员获得此效果）","params":{"key":"act1autochess_gar_event_selfkillenemy","garrison_key":"garrison_79_a","garrison_event_key":"gar_event_selfkillenemy","garrison_type":"garrison_add_bond","check_cnt":1.0,"bond_type":"bond_by_id","bond_id":"siracusaShip","bond_add_type":"by_count","bond_add_count":2.0,"max_add_count_per_battle":20.0}}]},"elite":{"slots":2,"bonds":["siracusaShip","arcaneShip"],"traits":[{"id":"garrison_79_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>所有【叙拉古】干员每击倒一名敌人使已激活的【叙拉古】层数+4（每场战斗至多叠加40层）","params":{"check_bond_id":"siracusaShip","give_garrison_id":"garrison_145_a","garrison_key":"garrison_79_b"},"recipientTrait":{"id":"garrison_145_a","effectType":"ADD_BOND","text":"<战斗中>使已激活的【叙拉古】层数+4（每场战斗至多叠加40层）","params":{"key":"act1autochess_gar_event_selfkillenemy","garrison_event_key":"gar_event_selfkillenemy","garrison_type":"garrison_add_bond","check_cnt":1.0,"bond_type":"bond_by_id","bond_add_type":"by_count","max_add_count_per_battle":40.0,"bond_id":"siracusaShip","bond_add_count":4.0,"garrison_key":"garrison_145_a"}}}]}}},{"id":"char_1042_phatm2","charId":"char_1042_phatm2","name":"酒神","tier":6,"stars":6,"profession":"辅助","branch":"巫役","position":"RANGED","category":"slot","avatar":"./assets/people/char_1042_phatm2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[{"id":"garrison_158_a","trigger":"SERVER_PREP_START","effectType":"SERVER_GAIN_RANDOM_EQUIP","text":"<进入休整期时>获得一件随机装备（不高于当前调度中心等级）","params":{"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[{"id":"garrison_158_b","trigger":"SERVER_PREP_START","effectType":"SERVER_GAIN_RANDOM_EQUIP","text":"<进入休整期时>获得两件随机装备（不高于当前调度中心等级）","params":{"conditionkey":"character_target_inboard"}},{"id":"garrison_159_b","trigger":"SERVER_PREP_START","effectType":"SERVER_GAIN_RANDOM_EQUIP","text":"<进入休整期时>获得两件随机装备（不高于当前调度中心等级）","params":{"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4133_logos","charId":"char_4133_logos","name":"逻各斯","tier":6,"stars":6,"profession":"术师","branch":"中坚术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_4133_logos.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["arcaneShip","visiShip"],"traits":[{"id":"garrison_92_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<获得时>【奥术】层数+10，【远见】层数+5\n<战斗中>【奥术】【远见】每叠加3层，本干员攻击速度+1","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":3.0,"bond_id":"arcaneShip,visiShip","attack_speed":1.0,"garrison_key":"garrison_92_a"}},{"id":"garrison_213_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【远见】层数+5","params":{"bond":"visiShip","count":5.0}},{"id":"garrison_217_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【奥术】层数+10","params":{"bond":"arcaneShip","count":10.0}}]},"elite":{"slots":2,"bonds":["arcaneShip","visiShip"],"traits":[{"id":"garrison_92_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<获得时>【奥术】层数+20，【远见】层数+10\n<战斗中>【奥术】【远见】每叠加3层，本干员攻击速度+2","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":3.0,"bond_id":"arcaneShip,visiShip","attack_speed":2.0,"garrison_key":"garrison_92_b"}},{"id":"garrison_213_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【远见】层数+10","params":{"bond":"visiShip","count":10.0}},{"id":"garrison_217_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND","text":"<获得时>【奥术】层数+20","params":{"bond":"arcaneShip","count":20.0}}]}}},{"id":"char_4204_mantra","charId":"char_4204_mantra","name":"真言","tier":6,"stars":6,"profession":"术师","branch":"本源术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_4204_mantra.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["sargonShip"],"traits":[{"id":"garrison_48_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【萨尔贡】每叠加5层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":5.0,"bond_id":"sargonShip","atk":0.01,"garrison_key":"garrison_48_a"}}]},"elite":{"slots":2,"bonds":["sargonShip"],"traits":[{"id":"garrison_48_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【萨尔贡】每叠加5层，本干员攻击力+2%","params":{"key":"act1autochess_gar_eff_attrByBond","divide_num":5.0,"bond_id":"sargonShip","atk":0.02,"garrison_key":"garrison_48_b"}}]}}},{"id":"char_4146_nymph","charId":"char_4146_nymph","name":"妮芙","tier":6,"stars":6,"profession":"术师","branch":"本源术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_4146_nymph.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["swiftShip","visiShip"],"traits":[{"id":"garrison_99_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人陷入恐惧使已激活的【迅捷】层数+4（每回合至多叠加20层）","params":{"key":"act1autochess_gar_event_enemy_abflag_inrange","garrison_key":"garrison_99_a","garrison_event_key":"gar_event_enemy_abflag_inrange","garrison_type":"garrison_add_bond","check_ab_flag":33.0,"prob":1.0,"bond_type":"bond_by_id","bond_id":"swiftShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":20.0}}]},"elite":{"slots":2,"bonds":["swiftShip","visiShip"],"traits":[{"id":"garrison_99_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人陷入恐惧使已激活的【迅捷】层数+8（每回合至多叠加40层）","params":{"key":"act1autochess_gar_event_enemy_abflag_inrange","garrison_key":"garrison_99_b","garrison_event_key":"gar_event_enemy_abflag_inrange","garrison_type":"garrison_add_bond","check_ab_flag":33.0,"prob":1.0,"bond_type":"bond_by_id","bond_id":"swiftShip","bond_add_type":"by_count","bond_add_count":8.0,"max_add_count_per_battle":40.0}}]}}},{"id":"char_4202_haruka","charId":"char_4202_haruka","name":"遥","tier":6,"stars":6,"profession":"辅助","branch":"护佑者","position":"RANGED","category":"slot","avatar":"./assets/people/char_4202_haruka.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["docShip","miraShip"],"traits":[{"id":"garrison_113_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【聚合】【奇迹】层数+1（每回合至多叠加12层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_113_a","garrison_event_key":"gar_event_enemykilled_inrange","kill_count":1.0,"bond_type":"bond_by_id","bond_id":"docShip,miraShip","bond_add_count":1.0,"bond_add_type":"by_count","max_add_count_per_battle":12.0,"garrison_type":"garrison_add_bond","use_attack_range":1.0}}]},"elite":{"slots":2,"bonds":["docShip","miraShip"],"traits":[{"id":"garrison_113_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>攻击范围内每有一名敌人被击倒使已激活的【聚合】【奇迹】层数+2（每回合至多叠加24层）","params":{"key":"act1autochess_gar_event_enemykilled_inrange","garrison_key":"garrison_113_b","garrison_event_key":"gar_event_enemykilled_inrange","kill_count":1.0,"bond_type":"bond_by_id","bond_id":"docShip,miraShip","bond_add_count":2.0,"bond_add_type":"by_count","max_add_count_per_battle":24.0,"garrison_type":"garrison_add_bond","use_attack_range":1.0}}]}}},{"id":"char_4134_cetsyr","charId":"char_4134_cetsyr","name":"魔王","tier":6,"stars":6,"profession":"辅助","branch":"吟游者","position":"RANGED","category":"preset","avatar":"./assets/people/char_4134_cetsyr.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["maniShip"],"traits":[{"id":"garrison_230_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的核心盟约层数+10","params":{"bond":"yanShip,kjeragShip,victoriaShip,sargonShip,ursusShip,kazimierzShip,egirShip,iberiaShip,lethaniaShip,siracusaShip","count":10.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["maniShip"],"traits":[{"id":"garrison_230_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND","text":"<休整期结束时>使已激活的核心盟约层数+20","params":{"bond":"yanShip,kjeragShip,victoriaShip,sargonShip,ursusShip,kazimierzShip,egirShip,iberiaShip,lethaniaShip,siracusaShip","count":20.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_350_surtr","charId":"char_350_surtr","name":"史尔特尔","tier":6,"stars":6,"profession":"近卫","branch":"术战者","position":"MELEE","category":"slot","avatar":"./assets/people/char_350_surtr.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["raidShip","indomShip"],"traits":[{"id":"garrison_117_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【突袭】【不屈】层数+4（每回合至多叠加16层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"raidShip,indomShip","bond_add_type":"by_count","bond_add_count":4.0,"max_add_count_per_battle":16.0,"garrison_key":"garrison_117_a"}}]},"elite":{"slots":2,"bonds":["raidShip","indomShip"],"traits":[{"id":"garrison_117_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使已激活的【突袭】【不屈】层数+8（每回合至多叠加32层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_by_id","bond_id":"raidShip,indomShip","bond_add_type":"by_count","bond_add_count":8.0,"max_add_count_per_battle":32.0,"garrison_key":"garrison_117_b"}}]}}},{"id":"char_4116_blkkgt","charId":"char_4116_blkkgt","name":"锏","tier":6,"stars":6,"profession":"近卫","branch":"剑豪","position":"MELEE","category":"slot","avatar":"./assets/people/char_4116_blkkgt.svg","aliases":["黑骑士","degenbrecher"],"roles":["battle_trigger","prep_gain"],"states":{"initial":{"slots":2,"bonds":["kazimierzShip","kjeragShip","lethaniaShip"],"traits":[{"id":"garrison_238_a","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_CHESS_ALL","text":"<获得时>自身所属盟约层数+8（无需激活盟约）\n<战斗中>部署时使自身已激活的盟约层数+8（每场战斗至多叠加24层）","params":{"count":8.0}},{"id":"garrison_240_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使自身已激活的盟约层数+8（每场战斗至多叠加24层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":8.0,"max_add_count_per_battle":24.0,"garrison_key":"garrison_240_a"}}]},"elite":{"slots":2,"bonds":["kazimierzShip","kjeragShip","lethaniaShip"],"traits":[{"id":"garrison_238_b","trigger":"SERVER_GAIN","effectType":"SERVER_ADD_BOND_CHESS_ALL","text":"<获得时>自身所属盟约层数+16（无需激活盟约）\n<战斗中>部署时使自身已激活的盟约层数+16（每场战斗至多叠加48层）","params":{"count":16.0}},{"id":"garrison_240_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>部署时使自身已激活的盟约层数+16（每场战斗至多叠加48层）","params":{"key":"act2autochess_gar_event_onstart","garrison_event_key":"gar_event_onstart","garrison_type":"garrison_add_bond","bond_type":"bond_self","bond_add_type":"by_count","bond_add_count":16.0,"max_add_count_per_battle":48.0,"garrison_key":"garrison_240_b"}}]}}},{"id":"char_4230_mcnist","charId":"char_4230_mcnist","name":"机械师","tier":6,"stars":6,"profession":"重装","branch":"哨戒铁卫","position":"MELEE","category":"preset","avatar":"./assets/people/char_4230_mcnist.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip","steadShip"],"traits":[{"id":"garrison_174_a","trigger":"SERVER_PREP_START","effectType":"SERVER_MOST_BOND","text":"<进入休整期时>若同一行至少有三名干员，获得一名当前人数最多盟约的干员","params":{"conditionkey":"character_same_row","check_count":3.0}}]},"elite":{"slots":2,"bonds":["emptyShip","steadShip"],"traits":[{"id":"garrison_174_b","trigger":"SERVER_PREP_START","effectType":"SERVER_MOST_BOND","text":"<进入休整期时>获得一名当前人数最多盟约的干员","params":{"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4247_oxi","charId":"char_4247_oxi","name":"塔露拉","tier":6,"stars":6,"profession":"近卫","branch":"本源近卫","position":"MELEE","category":"slot","avatar":"./assets/people/char_4247_oxi.svg","aliases":[],"roles":["battle_trigger"],"states":{"initial":{"slots":2,"bonds":["ursusShip","arcaneShip","emptyShip"],"traits":[{"id":"garrison_23_a","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>【乌萨斯】盟约获得强化：击倒单位时叠加的临时层数提升至4层；在场6名不同【乌萨斯】干员时，提升至6层","params":{"key":"act3autochess_gar_effect_ursusexbondcnt","ex_bond_cnt":2.0,"ex_bond_cnt[power]":2.0,"garrison_key":"garrison_23_a"}}]},"elite":{"slots":2,"bonds":["ursusShip","arcaneShip","emptyShip"],"traits":[{"id":"garrison_23_b","trigger":"IN_BATTLE","effectType":"ADD_BOND","text":"<战斗中>【乌萨斯】盟约获得强化：击倒单位时叠加的临时层数提升至6层；在场6名不同【乌萨斯】干员时，提升至8层","params":{"key":"act3autochess_gar_effect_ursusexbondcnt","ex_bond_cnt":4.0,"ex_bond_cnt[power]":4.0,"garrison_key":"garrison_23_b"}}]}}},{"id":"char_2015_dusk","charId":"char_2015_dusk","name":"夕","tier":6,"stars":6,"profession":"术师","branch":"扩散术师","position":"RANGED","category":"slot","avatar":"./assets/people/char_2015_dusk.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["yanShip","arcaneShip"],"traits":[{"id":"garrison_128_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>本回合每获得过一名干员(已获得{showtag_value_1}名)，使已激活的【炎】【奥术】层数+2（每回合至多叠加24层）","params":{"add_method":"round_gain_char","bond":"yanShip,arcaneShip","multi":2.0,"max":24.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["yanShip","arcaneShip"],"traits":[{"id":"garrison_128_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_METHOD","text":"<休整期结束时>本回合每获得过一名干员(已获得{showtag_value_1}名)，使已激活的【炎】【奥术】层数+4（每回合至多叠加48层）","params":{"add_method":"round_gain_char","bond":"yanShip,arcaneShip","multi":4.0,"max":48.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"char_4193_lemuen","charId":"char_4193_lemuen","name":"蕾缪安","tier":6,"stars":6,"profession":"狙击","branch":"神射手","position":"RANGED","category":"slot","avatar":"./assets/people/char_4193_lemuen.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["preciShip","swiftShip"],"traits":[{"id":"garrison_234_a","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【精准】【迅捷】每叠加5层，本干员攻击力+1%","params":{"key":"act1autochess_gar_eff_attrByBond","garrison_key":"garrison_234_a","divide_num":5.0,"bond_id":"preciShip,swiftShip","atk":0.01}}]},"elite":{"slots":2,"bonds":["preciShip","swiftShip"],"traits":[{"id":"garrison_234_b","trigger":"IN_BATTLE","effectType":"GAIN_BUFF","text":"<战斗中>【精准】【迅捷】每叠加5层，本干员攻击力+2%","params":{"key":"act1autochess_gar_eff_attrByBond","garrison_key":"garrison_234_b","divide_num":5.0,"bond_id":"preciShip,swiftShip","atk":0.02}}]}}},{"id":"char_249_mlyss","charId":"char_249_mlyss","name":"缪尔赛思","tier":6,"stars":6,"profession":"先锋","branch":"战术家","position":"RANGED","category":"slot","avatar":"./assets/people/char_249_mlyss.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[{"id":"garrison_197_a","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得一个“变形同构体”","params":{"chess":"chess_item_6_03_e_a","count":1.0}}]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[{"id":"garrison_197_b","trigger":"SERVER_GAIN","effectType":"SERVER_GAIN_EQUIP","text":"<获得时>获得两个“变形同构体”","params":{"chess":"chess_item_6_03_e_a","count":2.0}}]}}},{"id":"char_485_pallas","charId":"char_485_pallas","name":"帕拉斯","tier":6,"stars":6,"profession":"近卫","branch":"教官","position":"MELEE","category":"slot","avatar":"./assets/people/char_485_pallas.svg","aliases":[],"roles":["prep_gain"],"states":{"initial":{"slots":2,"bonds":["skillfulShip","deputShip"],"traits":[{"id":"garrison_177_a","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_POSITION","text":"<休整期结束时>使自身以及身前一格干员已激活的盟约层数+9","params":{"dir":"front","count":9.0,"conditionkey":"character_target_inboard"}}]},"elite":{"slots":2,"bonds":["skillfulShip","deputShip"],"traits":[{"id":"garrison_177_b","trigger":"SERVER_PREP_FIN","effectType":"SERVER_ADD_BOND_POSITION","text":"<休整期结束时>使自身以及身前一格干员已激活的盟约层数+18","params":{"dir":"front","count":18.0,"conditionkey":"character_target_inboard"}}]}}},{"id":"diy.char_103_angel","charId":"char_103_angel","name":"能天使","tier":5,"stars":6,"profession":"狙击","branch":"速射手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_103_angel.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_456_ash","charId":"char_456_ash","name":"灰烬","tier":5,"stars":6,"profession":"狙击","branch":"速射手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_456_ash.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_340_shwaz","charId":"char_340_shwaz","name":"黑","tier":5,"stars":6,"profession":"狙击","branch":"重射手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_340_shwaz.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1048_orchd2","charId":"char_1048_orchd2","name":"焰狐龙梓兰","tier":5,"stars":6,"profession":"狙击","branch":"重射手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_1048_orchd2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_300_phenxi","charId":"char_300_phenxi","name":"菲亚梅塔","tier":5,"stars":6,"profession":"狙击","branch":"炮手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_300_phenxi.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_197_poca","charId":"char_197_poca","name":"早露","tier":5,"stars":6,"profession":"狙击","branch":"攻城手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_197_poca.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["ursusShip"],"traits":[]},"elite":{"slots":2,"bonds":["ursusShip"],"traits":[]}}},{"id":"diy.char_2012_typhon","charId":"char_2012_typhon","name":"提丰","tier":5,"stars":6,"profession":"狙击","branch":"攻城手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_2012_typhon.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1035_wisdel","charId":"char_1035_wisdel","name":"维什戴尔","tier":5,"stars":6,"profession":"狙击","branch":"投掷手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_1035_wisdel.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1013_chen2","charId":"char_1013_chen2","name":"假日威龙陈","tier":5,"stars":6,"profession":"狙击","branch":"散射手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_1013_chen2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4117_ray","charId":"char_4117_ray","name":"莱伊","tier":5,"stars":6,"profession":"狙击","branch":"猎手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4117_ray.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4138_narant","charId":"char_4138_narant","name":"娜仁图亚","tier":5,"stars":6,"profession":"狙击","branch":"回环射手","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4138_narant.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["sargonShip"],"traits":[]},"elite":{"slots":2,"bonds":["sargonShip"],"traits":[]}}},{"id":"diy.char_112_siege","charId":"char_112_siege","name":"推进之王","tier":5,"stars":6,"profession":"先锋","branch":"尖兵","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_112_siege.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[]}}},{"id":"diy.char_222_bpipe","charId":"char_222_bpipe","name":"风笛","tier":5,"stars":6,"profession":"先锋","branch":"冲锋手","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_222_bpipe.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[]}}},{"id":"diy.char_362_saga","charId":"char_362_saga","name":"嵯峨","tier":5,"stars":6,"profession":"先锋","branch":"尖兵","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_362_saga.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_479_sleach","charId":"char_479_sleach","name":"琴柳","tier":5,"stars":6,"profession":"先锋","branch":"执旗手","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_479_sleach.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[]}}},{"id":"diy.char_4087_ines","charId":"char_4087_ines","name":"伊内丝","tier":5,"stars":6,"profession":"先锋","branch":"情报官","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4087_ines.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_134_ifrit","charId":"char_134_ifrit","name":"伊芙利特","tier":5,"stars":6,"profession":"术师","branch":"轰击术师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_134_ifrit.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4229_aphris","charId":"char_4229_aphris","name":"谬因","tier":5,"stars":6,"profession":"术师","branch":"轰击术师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4229_aphris.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_213_mostma","charId":"char_213_mostma","name":"莫斯提马","tier":5,"stars":6,"profession":"术师","branch":"扩散术师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_213_mostma.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_2013_cerber","charId":"char_2013_cerber","name":"刻俄柏","tier":5,"stars":6,"profession":"术师","branch":"中坚术师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_2013_cerber.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4141_marcil","charId":"char_4141_marcil","name":"玛露西尔","tier":5,"stars":6,"profession":"术师","branch":"扩散术师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4141_marcil.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4080_lin","charId":"char_4080_lin","name":"林","tier":5,"stars":6,"profession":"术师","branch":"阵法术师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4080_lin.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_377_gdglow","charId":"char_377_gdglow","name":"澄闪","tier":5,"stars":6,"profession":"术师","branch":"驭械术师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_377_gdglow.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[]}}},{"id":"diy.char_450_necras","charId":"char_450_necras","name":"死芒","tier":5,"stars":6,"profession":"术师","branch":"塑灵术师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_450_necras.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[]}}},{"id":"diy.char_4152_morphs","charId":"char_4152_morphs","name":"莫菲丝","tier":5,"stars":6,"profession":"术师","branch":"塑灵术师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4152_morphs.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[]}}},{"id":"diy.char_248_mgllan","charId":"char_248_mgllan","name":"麦哲伦","tier":5,"stars":6,"profession":"辅助","branch":"召唤师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_248_mgllan.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4195_radian","charId":"char_4195_radian","name":"电弧","tier":5,"stars":6,"profession":"辅助","branch":"召唤师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4195_radian.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_2023_ling","charId":"char_2023_ling","name":"令","tier":5,"stars":6,"profession":"辅助","branch":"召唤师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_2023_ling.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_4212_nasti","charId":"char_4212_nasti","name":"娜斯提","tier":5,"stars":6,"profession":"辅助","branch":"工匠","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4212_nasti.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_245_cello","charId":"char_245_cello","name":"塑心","tier":5,"stars":6,"profession":"辅助","branch":"巫役","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_245_cello.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_250_phatom","charId":"char_250_phatom","name":"傀影","tier":5,"stars":6,"profession":"特种","branch":"处决者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_250_phatom.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[]}}},{"id":"diy.char_1028_texas2","charId":"char_1028_texas2","name":"缄默德克萨斯","tier":5,"stars":6,"profession":"特种","branch":"处决者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1028_texas2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_1029_yato2","charId":"char_1029_yato2","name":"麒麟R夜刀","tier":5,"stars":6,"profession":"特种","branch":"处决者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1029_yato2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1502_crosly","charId":"char_1502_crosly","name":"弑君者","tier":5,"stars":6,"profession":"特种","branch":"处决者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1502_crosly.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1033_swire2","charId":"char_1033_swire2","name":"琳琅诗怀雅","tier":5,"stars":6,"profession":"特种","branch":"行商","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1033_swire2.svg","aliases":["异诗","吉祥物"],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_225_haak","charId":"char_225_haak","name":"阿","tier":5,"stars":6,"profession":"特种","branch":"怪杰","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_225_haak.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_1041_angel2","charId":"char_1041_angel2","name":"新约能天使","tier":5,"stars":6,"profession":"特种","branch":"怪杰","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_1041_angel2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_4132_ascln","charId":"char_4132_ascln","name":"阿斯卡纶","tier":5,"stars":6,"profession":"特种","branch":"伏击客","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4132_ascln.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4246_dminon","charId":"char_4246_dminon","name":"国度","tier":5,"stars":6,"profession":"特种","branch":"伏击客","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4246_dminon.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["ursusShip"],"traits":[]},"elite":{"slots":2,"bonds":["ursusShip"],"traits":[]}}},{"id":"diy.char_4217_makoto","charId":"char_4217_makoto","name":"结城理","tier":5,"stars":6,"profession":"特种","branch":"傀儡师","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4217_makoto.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4048_doroth","charId":"char_4048_doroth","name":"多萝西","tier":5,"stars":6,"profession":"特种","branch":"陷阱师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4048_doroth.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4123_ela","charId":"char_4123_ela","name":"艾拉","tier":5,"stars":6,"profession":"特种","branch":"陷阱师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4123_ela.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_2027_wang","charId":"char_2027_wang","name":"望","tier":5,"stars":6,"profession":"特种","branch":"陷阱师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_2027_wang.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_1015_aglna2","charId":"char_1015_aglna2","name":"予愿安洁莉娜","tier":5,"stars":6,"profession":"特种","branch":"巡空者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1015_aglna2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_147_shining","charId":"char_147_shining","name":"闪灵","tier":5,"stars":6,"profession":"医疗","branch":"医师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_147_shining.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_003_kalts","charId":"char_003_kalts","name":"凯尔希","tier":5,"stars":6,"profession":"医疗","branch":"医师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_003_kalts.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1020_reed2","charId":"char_1020_reed2","name":"焰影苇草","tier":5,"stars":6,"profession":"医疗","branch":"咒愈师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_1020_reed2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[]}}},{"id":"diy.char_4056_titi","charId":"char_4056_titi","name":"缇缇","tier":5,"stars":6,"profession":"医疗","branch":"咒愈师","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_4056_titi.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["sargonShip"],"traits":[]},"elite":{"slots":2,"bonds":["sargonShip"],"traits":[]}}},{"id":"diy.char_1052_kalts2","charId":"char_1052_kalts2","name":"凯尔希·思衡托","tier":5,"stars":6,"profession":"医疗","branch":"守望者","position":"RANGED","category":"diy","avatar":"./assets/people/diy.char_1052_kalts2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_136_hsguma","charId":"char_136_hsguma","name":"星熊","tier":5,"stars":6,"profession":"重装","branch":"铁卫","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_136_hsguma.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_2014_nian","charId":"char_2014_nian","name":"年","tier":5,"stars":6,"profession":"重装","branch":"铁卫","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_2014_nian.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_311_mudrok","charId":"char_311_mudrok","name":"泥岩","tier":5,"stars":6,"profession":"重装","branch":"不屈者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_311_mudrok.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4039_horn","charId":"char_4039_horn","name":"号角","tier":5,"stars":6,"profession":"重装","branch":"要塞","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4039_horn.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["victoriaShip"],"traits":[]},"elite":{"slots":2,"bonds":["victoriaShip"],"traits":[]}}},{"id":"diy.char_4194_rmixer","charId":"char_4194_rmixer","name":"信仰搅拌机","tier":5,"stars":6,"profession":"重装","branch":"哨戒铁卫","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4194_rmixer.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_4235_thumpy","charId":"char_4235_thumpy","name":"珊比","tier":5,"stars":6,"profession":"重装","branch":"本源铁卫","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4235_thumpy.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1044_hsgma2","charId":"char_1044_hsgma2","name":"斩业星熊","tier":5,"stars":6,"profession":"重装","branch":"驭法铁卫","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1044_hsgma2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_2024_chyue","charId":"char_2024_chyue","name":"重岳","tier":5,"stars":6,"profession":"近卫","branch":"斗士","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_2024_chyue.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_172_svrash","charId":"char_172_svrash","name":"银灰","tier":5,"stars":6,"profession":"近卫","branch":"领主","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_172_svrash.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["kjeragShip"],"traits":[]},"elite":{"slots":2,"bonds":["kjeragShip"],"traits":[]}}},{"id":"diy.char_4182_oblvns","charId":"char_4182_oblvns","name":"丰川祥子","tier":5,"stars":6,"profession":"近卫","branch":"领主","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4182_oblvns.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_617_sharp2","charId":"char_617_sharp2","name":"领主·Sharp","tier":5,"stars":6,"profession":"近卫","branch":"领主","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_617_sharp2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_010_chen","charId":"char_010_chen","name":"陈","tier":5,"stars":6,"profession":"近卫","branch":"剑豪","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_010_chen.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_017_huang","charId":"char_017_huang","name":"煌","tier":5,"stars":6,"profession":"近卫","branch":"强攻手","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_017_huang.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1026_gvial2","charId":"char_1026_gvial2","name":"百炼嘉维尔","tier":5,"stars":6,"profession":"近卫","branch":"强攻手","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1026_gvial2.svg","aliases":["异嘉","嘉维尔"],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1050_chen3","charId":"char_1050_chen3","name":"赤刃明霄陈","tier":5,"stars":6,"profession":"近卫","branch":"术战者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1050_chen3.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_4121_zuole","charId":"char_4121_zuole","name":"左乐","tier":5,"stars":6,"profession":"近卫","branch":"武者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4121_zuole.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}},{"id":"diy.char_4011_lessng","charId":"char_4011_lessng","name":"止颂","tier":5,"stars":6,"profession":"近卫","branch":"无畏者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_4011_lessng.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["lethaniaShip"],"traits":[]},"elite":{"slots":2,"bonds":["lethaniaShip"],"traits":[]}}},{"id":"diy.char_1032_excu2","charId":"char_1032_excu2","name":"圣约送葬人","tier":5,"stars":6,"profession":"近卫","branch":"收割者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1032_excu2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["emptyShip"],"traits":[]},"elite":{"slots":2,"bonds":["emptyShip"],"traits":[]}}},{"id":"diy.char_1043_leizi2","charId":"char_1043_leizi2","name":"司霆惊蛰","tier":5,"stars":6,"profession":"近卫","branch":"解放者","position":"MELEE","category":"diy","avatar":"./assets/people/diy.char_1043_leizi2.svg","aliases":[],"roles":["member"],"states":{"initial":{"slots":2,"bonds":["yanShip"],"traits":[]},"elite":{"slots":2,"bonds":["yanShip"],"traits":[]}}}],"equipment":[{"id":"chess_item_1_01_e_a","family":"chess_item_1_01_e_a","name":"维式重锤","tier":1,"quality":"base","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+15%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.15}}]},{"id":"chess_item_1_01_e_b","family":"chess_item_1_01_e_a","name":"维式重锤","tier":1,"quality":"advanced","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+25%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.25}}]},{"id":"chess_item_1_02_e_a","family":"chess_item_1_02_e_a","name":"坚守盾牌","tier":1,"quality":"base","consumable":false,"grantsBond":"steadShip","copiesEquipmentBonds":false,"description":"防御力+20%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","def":0.2}}]},{"id":"chess_item_1_02_e_b","family":"chess_item_1_02_e_a","name":"坚守盾牌","tier":1,"quality":"advanced","consumable":false,"grantsBond":"steadShip","copiesEquipmentBonds":false,"description":"防御力+35%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","def":0.35}}]},{"id":"chess_item_1_03_e_a","family":"chess_item_1_03_e_a","name":"盟约之币","tier":1,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，并获得1资金","effects":[{"key":"equip_destory_gain_random_coin","params":{"min":1.0,"max":1.0}}]},{"id":"chess_item_1_03_e_b","family":"chess_item_1_03_e_a","name":"盟约之币","tier":1,"quality":"advanced","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，并获得2资金","effects":[{"key":"equip_destory_gain_random_coin","params":{"min":2.0,"max":2.0}}]},{"id":"chess_item_1_04_e_a","family":"chess_item_1_04_e_a","name":"随身身份牌","tier":1,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，并使携带者所属盟约层数+3（无需激活盟约）","effects":[{"key":"use_equip_bond_layer","params":{"layer":3.0}}]},{"id":"chess_item_1_04_e_b","family":"chess_item_1_04_e_a","name":"随身身份牌","tier":1,"quality":"advanced","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，并使携带者所属盟约层数+6（无需激活盟约）","effects":[{"key":"use_equip_bond_layer","params":{"layer":6.0}}]},{"id":"chess_item_1_05_e_a","family":"chess_item_1_05_e_a","name":"源石溶剂","tier":1,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者每秒流失60点生命值，攻击力+40%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.4}},{"key":"env_gbuff_new_with_verify","params":{"key":"periodic_damage","damage":60.0}}]},{"id":"chess_item_1_05_e_b","family":"chess_item_1_05_e_a","name":"源石溶剂","tier":1,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者每秒流失60点生命值，攻击力+60%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.6}},{"key":"env_gbuff_new_with_verify","params":{"key":"periodic_damage","damage":60.0}}]},{"id":"chess_item_1_06_e_a","family":"chess_item_1_06_e_a","name":"虹彩活血饮料","tier":1,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者无法被治疗，每秒回复75点生命值","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm126_global_buff","value":75.0}}]},{"id":"chess_item_1_06_e_b","family":"chess_item_1_06_e_a","name":"虹彩活血饮料","tier":1,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者无法被治疗，每秒回复150点生命值","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm126_global_buff","value":150.0}}]},{"id":"chess_item_1_07_e_a","family":"chess_item_1_07_e_a","name":"雪祀之衣","tier":1,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"生命上限+15%，使携带者更不容易受到攻击且阻挡数-1","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm127_global_buff","block_cnt":-1.0,"taunt_level":-1.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","max_hp":0.15}}]},{"id":"chess_item_1_07_e_b","family":"chess_item_1_07_e_a","name":"雪祀之衣","tier":1,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"生命上限+25%，使携带者更不容易受到攻击且阻挡数-1","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm127_global_buff","block_cnt":-1.0,"taunt_level":-1.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","max_hp":0.25}}]},{"id":"chess_item_2_01_e_a","family":"chess_item_2_01_e_a","name":"不屈弹射器","tier":2,"quality":"base","consumable":false,"grantsBond":"indomShip","copiesEquipmentBonds":false,"description":"再部署时间-30%，生命上限-30%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm056_global_buff","respawn_time":-0.3,"max_hp":-0.3}}]},{"id":"chess_item_2_01_e_b","family":"chess_item_2_01_e_a","name":"不屈弹射器","tier":2,"quality":"advanced","consumable":false,"grantsBond":"indomShip","copiesEquipmentBonds":false,"description":"再部署时间-50%，生命上限-30%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm056_global_buff","respawn_time":-0.5,"max_hp":-0.3}}]},{"id":"chess_item_2_02_e_a","family":"chess_item_2_02_e_a","name":"紧急调度券","tier":2,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，随机获取当前调度中心内的1名干员（调度中心中对应干员消失）","effects":[{"key":"use_equip_take_shop","params":{"count":1.0}}]},{"id":"chess_item_2_02_e_b","family":"chess_item_2_02_e_a","name":"紧急调度券","tier":2,"quality":"advanced","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，随机获取当前调度中心内的2名干员（调度中心中对应干员消失）","effects":[{"key":"use_equip_take_shop","params":{"count":2.0}}]},{"id":"chess_item_2_03_e_a","family":"chess_item_2_03_e_a","name":"战栗维式重锤","tier":2,"quality":"base","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+20%；若携带者是地面干员则攻击时有10%概率使目标战栗2秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.2}},{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm045_global_buff","prob":0.1,"disarmed_duration":2.0,"big_hammer":"none"}}]},{"id":"chess_item_2_03_e_b","family":"chess_item_2_03_e_a","name":"战栗维式重锤","tier":2,"quality":"advanced","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+35%；若携带者是地面干员则攻击时有10%概率使目标战栗2秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.35}},{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm045_global_buff","prob":0.1,"disarmed_duration":2.0,"big_hammer":"none"}}]},{"id":"chess_item_2_04_e_a","family":"chess_item_2_04_e_a","name":"萨尔贡浓茶","tier":2,"quality":"base","consumable":false,"grantsBond":"sargonShip","copiesEquipmentBonds":false,"description":"技力自然回复速度+0.15/秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm050_global_buff","sp_recovery_per_sec":0.15}}]},{"id":"chess_item_2_04_e_b","family":"chess_item_2_04_e_a","name":"萨尔贡浓茶","tier":2,"quality":"advanced","consumable":false,"grantsBond":"sargonShip","copiesEquipmentBonds":false,"description":"技力自然回复速度+0.25/秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm050_global_buff","sp_recovery_per_sec":0.25}}]},{"id":"chess_item_2_05_e_a","family":"chess_item_2_05_e_a","name":"精打细算玩偶","tier":2,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，之后每回合开始时额外获得1资金","effects":[{"key":"gain_coin_when_round_start","params":{"count":1.0}}]},{"id":"chess_item_2_05_e_b","family":"chess_item_2_05_e_a","name":"精打细算玩偶","tier":2,"quality":"advanced","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，之后每回合开始时额外获得2资金","effects":[{"key":"gain_coin_when_round_start","params":{"count":2.0}}]},{"id":"chess_item_2_06_e_a","family":"chess_item_2_06_e_a","name":"简易通讯机","tier":2,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，随机获得1名拥有该干员第一盟约的干员","effects":[{"key":"equip_destory_first_bond_char","params":{"count":1.0}}]},{"id":"chess_item_2_06_e_b","family":"chess_item_2_06_e_a","name":"简易通讯机","tier":2,"quality":"advanced","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，随机获得2名拥有该干员第一盟约的干员","effects":[{"key":"equip_destory_first_bond_char","params":{"count":2.0}}]},{"id":"chess_item_2_07_e_a","family":"chess_item_2_07_e_a","name":"见钱眼开玩偶","tier":2,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，下回合额外获得2资金","effects":[{"key":"use_equip_next_gold","params":{"count":2.0}}]},{"id":"chess_item_2_07_e_b","family":"chess_item_2_07_e_a","name":"见钱眼开玩偶","tier":2,"quality":"advanced","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，下回合额外获得4资金","effects":[{"key":"use_equip_next_gold","params":{"count":4.0}}]},{"id":"chess_item_2_08_e_a","family":"chess_item_2_08_e_a","name":"卫戍推荐信","tier":2,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"休整期结束时，使携带者所属的已激活盟约层数+1","effects":[{"key":"prep_end_act_bond","params":{"count":1.0}}]},{"id":"chess_item_2_08_e_b","family":"chess_item_2_08_e_a","name":"卫戍推荐信","tier":2,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"休整期结束时，使携带者所属的已激活盟约层数+2","effects":[{"key":"prep_end_act_bond","params":{"count":2.0}}]},{"id":"chess_item_2_09_e_a","family":"chess_item_2_09_e_a","name":"聚合急救箱","tier":2,"quality":"base","consumable":false,"grantsBond":"docShip","copiesEquipmentBonds":false,"description":"攻击范围内每个友方干员首次生命值低于50%时，立刻治疗其35%最大生命值","effects":[{"key":"char_dynamic_ability_new","params":{"at_root":0.0,"key":"act3autochess_equip_acarm136_ability","hp_ratio":0.35,"check_hp_ratio":0.5}}]},{"id":"chess_item_2_09_e_b","family":"chess_item_2_09_e_a","name":"聚合急救箱","tier":2,"quality":"advanced","consumable":false,"grantsBond":"docShip","copiesEquipmentBonds":false,"description":"攻击范围内每个友方干员首次生命值低于50%时，立刻治疗其50%最大生命值","effects":[{"key":"char_dynamic_ability_new","params":{"at_root":0.0,"key":"act3autochess_equip_acarm136_ability","hp_ratio":0.5,"check_hp_ratio":0.5}}]},{"id":"chess_item_2_10_e_a","family":"chess_item_2_10_e_a","name":"灵巧涡轮手套","tier":2,"quality":"base","consumable":false,"grantsBond":"skillfulShip","copiesEquipmentBonds":false,"description":"部署后每秒攻击速度+2（最多叠加20次），受到伤害时失去该效果","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm132_global_buff","attack_speed":2.0,"atk_speed_layer_max":20.0}}]},{"id":"chess_item_2_10_e_b","family":"chess_item_2_10_e_a","name":"灵巧涡轮手套","tier":2,"quality":"advanced","consumable":false,"grantsBond":"skillfulShip","copiesEquipmentBonds":false,"description":"部署后每秒攻击速度+3（最多叠加20次），受到伤害时失去该效果","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm132_global_buff","attack_speed":3.0,"atk_speed_layer_max":20.0}}]},{"id":"chess_item_3_01_e_a","family":"chess_item_3_01_e_a","name":"叙拉古正装","tier":3,"quality":"base","consumable":false,"grantsBond":"siracusaShip","copiesEquipmentBonds":false,"description":"攻击速度+15，携带者部署方向左右两侧的我方干员攻击速度+10","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","attack_speed":15.0}},{"key":"char_dynamic_ability_new","params":{"at_root":1.0,"key":"act2autochess_equip_acarm121_ability","attack_speed":10.0}}]},{"id":"chess_item_3_01_e_b","family":"chess_item_3_01_e_a","name":"叙拉古正装","tier":3,"quality":"advanced","consumable":false,"grantsBond":"siracusaShip","copiesEquipmentBonds":false,"description":"攻击速度+25，携带者部署方向左右两侧的我方干员攻击速度+15","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","attack_speed":25.0}},{"key":"char_dynamic_ability_new","params":{"at_root":1.0,"key":"act2autochess_equip_acarm121_ability","attack_speed":15.0}}]},{"id":"chess_item_3_02_e_a","family":"chess_item_3_02_e_a","name":"精准狙击镜","tier":3,"quality":"base","consumable":false,"grantsBond":"preciShip","copiesEquipmentBonds":false,"description":"攻击距离自身3格及以上的目标时，伤害提高30%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm063_global_buff","radius":3.0,"damage_scale":1.3}}]},{"id":"chess_item_3_02_e_b","family":"chess_item_3_02_e_a","name":"精准狙击镜","tier":3,"quality":"advanced","consumable":false,"grantsBond":"preciShip","copiesEquipmentBonds":false,"description":"攻击距离自身3格及以上的目标时，伤害提高50%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm063_global_buff","radius":3.0,"damage_scale":1.5}}]},{"id":"chess_item_3_03_e_a","family":"chess_item_3_03_e_a","name":"炎国短刀","tier":3,"quality":"base","consumable":false,"grantsBond":"yanShip","copiesEquipmentBonds":false,"description":"每开启一次技能，获得5%的攻击力加成（最多叠加10次）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1vautochess_equip_acarm024_global_buff","prob":1.0,"atk":0.05,"atk_buff_cnt":10.0}}]},{"id":"chess_item_3_03_e_b","family":"chess_item_3_03_e_a","name":"炎国短刀","tier":3,"quality":"advanced","consumable":false,"grantsBond":"yanShip","copiesEquipmentBonds":false,"description":"每开启一次技能，获得8%的攻击力加成（最多叠加10次）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1vautochess_equip_acarm024_global_buff","prob":1.0,"atk":0.08,"atk_buff_cnt":10.0}}]},{"id":"chess_item_3_04_e_a","family":"chess_item_3_04_e_a","name":"迅捷作战粮","tier":3,"quality":"base","consumable":false,"grantsBond":"swiftShip","copiesEquipmentBonds":false,"description":"部署时，获得3点技力；每有一个同盟约的其他干员，额外获得3点技力","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm051_global_buff","sp_each_person":3.0}}]},{"id":"chess_item_3_04_e_b","family":"chess_item_3_04_e_a","name":"迅捷作战粮","tier":3,"quality":"advanced","consumable":false,"grantsBond":"swiftShip","copiesEquipmentBonds":false,"description":"部署时，获得6点技力；每有一个同盟约的其他干员，额外获得6点技力","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm051_global_buff","sp_each_person":6.0}}]},{"id":"chess_item_3_05_e_a","family":"chess_item_3_05_e_a","name":"歌利亚头盔","tier":3,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"生命上限+25%；部署时若身前一格没有其他干员，生命上限额外+15%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm049_global_buff","init_max_hp":0.25,"ex_max_hp":0.15}}]},{"id":"chess_item_3_05_e_b","family":"chess_item_3_05_e_a","name":"歌利亚头盔","tier":3,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"生命上限+45%；部署时若身前一格没有其他干员，生命上限额外+25%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm049_global_buff","init_max_hp":0.45,"ex_max_hp":0.25}}]},{"id":"chess_item_3_06_e_a","family":"chess_item_3_06_e_a","name":"阿戈尔重刃","tier":3,"quality":"base","consumable":false,"grantsBond":"egirShip","copiesEquipmentBonds":false,"description":"攻击力+40%，攻击速度-10","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.4,"attack_speed":-10.0}}]},{"id":"chess_item_3_06_e_b","family":"chess_item_3_06_e_a","name":"阿戈尔重刃","tier":3,"quality":"advanced","consumable":false,"grantsBond":"egirShip","copiesEquipmentBonds":false,"description":"攻击力+60%，攻击速度-10","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.6,"attack_speed":-10.0}}]},{"id":"chess_item_3_07_e_a","family":"chess_item_3_07_e_a","name":"奥术法阵","tier":3,"quality":"base","consumable":false,"grantsBond":"arcaneShip","copiesEquipmentBonds":false,"description":"法术抗性+20，攻击使目标失去特殊能力5秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","magic_resistance":20.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"silence_attachment","silence":5.0}}]},{"id":"chess_item_3_07_e_b","family":"chess_item_3_07_e_a","name":"奥术法阵","tier":3,"quality":"advanced","consumable":false,"grantsBond":"arcaneShip","copiesEquipmentBonds":false,"description":"法术抗性+30，攻击使目标失去特殊能力5秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","magic_resistance":30.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"silence_attachment","silence":5.0}}]},{"id":"chess_item_3_08_e_a","family":"chess_item_3_08_e_a","name":"坚固维式重锤","tier":3,"quality":"base","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+25%；首次受到致命伤害时生命值不低于1，持续8秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.25}},{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm043_global_buff","undeadable_duration":8.0,"big_hammer":"none"}}]},{"id":"chess_item_3_08_e_b","family":"chess_item_3_08_e_a","name":"坚固维式重锤","tier":3,"quality":"advanced","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+45%；首次受到致命伤害时生命值不低于1，持续8秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.45}},{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm043_global_buff","undeadable_duration":8.0,"big_hammer":"none"}}]},{"id":"chess_item_3_09_e_a","family":"chess_item_3_09_e_a","name":"加速维式重锤","tier":3,"quality":"base","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+25%；攻击速度+30","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.25}},{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm044_global_buff","attack_speed":30.0,"big_hammer":"none"}}]},{"id":"chess_item_3_09_e_b","family":"chess_item_3_09_e_a","name":"加速维式重锤","tier":3,"quality":"advanced","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+45%；攻击速度+30","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.45}},{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm044_global_buff","attack_speed":30.0,"big_hammer":"none"}}]},{"id":"chess_item_3_10_e_a","family":"chess_item_3_10_e_a","name":"突袭手雷","tier":3,"quality":"base","consumable":false,"grantsBond":"raidShip","copiesEquipmentBonds":false,"description":"每次部署后的10秒内，攻击时使目标晕眩2秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm064_global_buff","stun":2.0,"duration":10.0}}]},{"id":"chess_item_3_10_e_b","family":"chess_item_3_10_e_a","name":"突袭手雷","tier":3,"quality":"advanced","consumable":false,"grantsBond":"raidShip","copiesEquipmentBonds":false,"description":"每次部署后的15秒内，攻击时使目标晕眩2秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm064_global_buff","stun":2.0,"duration":15.0}}]},{"id":"chess_item_3_11_e_a","family":"chess_item_3_11_e_a","name":"驮兽储蓄罐","tier":3,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，并随机获得1~6资金","effects":[{"key":"equip_destory_gain_random_coin","params":{"min":1.0,"max":6.0}}]},{"id":"chess_item_3_11_e_b","family":"chess_item_3_11_e_a","name":"驮兽储蓄罐","tier":3,"quality":"advanced","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，并随机获得2~12资金","effects":[{"key":"equip_destory_gain_random_coin","params":{"min":2.0,"max":12.0}}]},{"id":"chess_item_3_12_e_a","family":"chess_item_3_12_e_a","name":"乌萨斯呼吸器","tier":3,"quality":"base","consumable":false,"grantsBond":"ursusShip","copiesEquipmentBonds":false,"description":"阻挡数+1，攻击力+20%，每次再部署时上述加成效果叠加（最多叠加2次）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm138_global_buff","block_cnt_cell":1.0,"atk_cell":0.2,"layer_max":2.0}}]},{"id":"chess_item_3_12_e_b","family":"chess_item_3_12_e_a","name":"乌萨斯呼吸器","tier":3,"quality":"advanced","consumable":false,"grantsBond":"ursusShip","copiesEquipmentBonds":false,"description":"阻挡数+1，攻击力+30%，每次再部署时上述加成效果叠加（最多叠加3次）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm138_global_buff","block_cnt_cell":1.0,"atk_cell":0.3,"layer_max":3.0}}]},{"id":"chess_item_3_13_e_a","family":"chess_item_3_13_e_a","name":"多功能补剂","tier":3,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者每次造成伤害时，自身所属已激活盟约临时层数+1（每场战斗最多叠加12层）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm131_global_buff","temp_stack_count_add":1.0,"temp_stack_count_max":12.0}}]},{"id":"chess_item_3_13_e_b","family":"chess_item_3_13_e_a","name":"多功能补剂","tier":3,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者每次造成伤害时，自身所属已激活盟约临时层数+2（每场战斗最多叠加24层）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm131_global_buff","temp_stack_count_add":2.0,"temp_stack_count_max":24.0}}]},{"id":"chess_item_3_14_e_a","family":"chess_item_3_14_e_a","name":"伊比利亚骨刺刀","tier":3,"quality":"base","consumable":false,"grantsBond":"iberiaShip","copiesEquipmentBonds":false,"description":"携带者每次造成伤害时，额外造成1次相当于自身攻击力25%的法术伤害","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm133_global_buff","atk_scale":0.25,"double_damage":0.0}}]},{"id":"chess_item_3_14_e_b","family":"chess_item_3_14_e_a","name":"伊比利亚骨刺刀","tier":3,"quality":"advanced","consumable":false,"grantsBond":"iberiaShip","copiesEquipmentBonds":false,"description":"携带者每次造成伤害时，额外造成2次相当于自身攻击力25%的法术伤害","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm133_global_buff","atk_scale":0.25,"double_damage":1.0}}]},{"id":"chess_item_3_15_e_a","family":"chess_item_3_15_e_a","name":"定期存折","tier":3,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，获得{showtag_value_1}资金（持有时每回合+1）","effects":[{"key":"equip_destory_gain_coin","params":{"value":1.0,"n":1.0,"delta":1.0}}]},{"id":"chess_item_3_16_e_a","family":"chess_item_3_16_e_a","name":"不退者之盾","tier":3,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"免疫晕眩、冻结等特殊状态，若与“不退者力场”同时持有则组合为“不退者卫护系统”","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm059_global_buff","hp_ratio":0.0}}]},{"id":"chess_item_4_01_e_a","family":"chess_item_4_01_e_a","name":"寻呼模块","tier":4,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，在调度中心出现至多3名拥有该干员第一盟约的干员，免费获取其中1名（不高于当前调度中心等级）","effects":[{"key":"use_equip_spe_goods_first_bond","params":{"option_count":3.0,"select_count":1.0}}]},{"id":"chess_item_4_02_e_a","family":"chess_item_4_02_e_a","name":"蜂鸣器","tier":4,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"更容易受到攻击，生命上限+40%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm054_global_buff","taunt_level":1.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","max_hp":0.4}}]},{"id":"chess_item_4_02_e_b","family":"chess_item_4_02_e_a","name":"蜂鸣器","tier":4,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"更容易受到攻击，生命上限+60%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm054_global_buff","taunt_level":1.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","max_hp":0.6}}]},{"id":"chess_item_4_03_e_a","family":"chess_item_4_03_e_a","name":"伪装服","tier":4,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"首次受到伤害后获得隐匿，持续15秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act2autochess_equip_acarm055_global_buff","duration":15.0}}]},{"id":"chess_item_4_03_e_b","family":"chess_item_4_03_e_a","name":"伪装服","tier":4,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"首次受到伤害后获得隐匿，持续25秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act2autochess_equip_acarm055_global_buff","duration":25.0}}]},{"id":"chess_item_4_04_e_a","family":"chess_item_4_04_e_a","name":"卡西米尔竞技旗","tier":4,"quality":"base","consumable":false,"grantsBond":"kazimierzShip","copiesEquipmentBonds":false,"description":"部署后15秒内造成的伤害提升至135%，随后逐渐衰减","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act2autochess_equip_acarm120_global_buff","damage_scale":1.35,"interval":15.0,"ex_interval":0.5,"damage_scale_minus":-0.04}}]},{"id":"chess_item_4_04_e_b","family":"chess_item_4_04_e_a","name":"卡西米尔竞技旗","tier":4,"quality":"advanced","consumable":false,"grantsBond":"kazimierzShip","copiesEquipmentBonds":false,"description":"部署后15秒内造成的伤害提升至160%，随后逐渐衰减","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act2autochess_equip_acarm120_global_buff","damage_scale":1.6,"interval":15.0,"ex_interval":0.5,"damage_scale_minus":-0.07}}]},{"id":"chess_item_4_05_e_a","family":"chess_item_4_05_e_a","name":"灼燃维式重锤","tier":4,"quality":"base","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+30%；造成法术伤害时附带相当于10%伤害的灼燃损伤","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.3}},{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm042_global_buff","damage_scale":0.1,"big_hammer":"none"}}]},{"id":"chess_item_4_05_e_b","family":"chess_item_4_05_e_a","name":"灼燃维式重锤","tier":4,"quality":"advanced","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+50%；造成法术伤害时附带相当于10%伤害的灼燃损伤","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.5}},{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm042_global_buff","damage_scale":0.1,"big_hammer":"none"}}]},{"id":"chess_item_4_07_e_a","family":"chess_item_4_07_e_a","name":"护盾无人机","tier":4,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"治疗时有10%概率使目标获得1层护盾（最多1层）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm061_global_buff","prob":0.1,"max_stack_cnt":1.0}}]},{"id":"chess_item_4_07_e_b","family":"chess_item_4_07_e_a","name":"护盾无人机","tier":4,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"治疗时有15%概率使目标获得1层护盾（最多1层）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm061_global_buff","prob":0.15,"max_stack_cnt":1.0}}]},{"id":"chess_item_4_08_e_a","family":"chess_item_4_08_e_a","name":"M3茧甲","tier":4,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"战斗阶段被击倒时立刻复活（一场战斗仅1次）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm068_global_buff","max_respawn_cnt":1.0}}]},{"id":"chess_item_4_08_e_b","family":"chess_item_4_08_e_a","name":"M3茧甲","tier":4,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"战斗阶段被击倒时立刻复活（一场战斗仅2次）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm068_global_buff","max_respawn_cnt":2.0}}]},{"id":"chess_item_4_09_e_a","family":"chess_item_4_09_e_a","name":"莱塔尼亚小鼓","tier":4,"quality":"base","consumable":false,"grantsBond":"lethaniaShip","copiesEquipmentBonds":false,"description":"携带者攻击范围内每次有单位被击倒时回复2技力","effects":[{"key":"char_dynamic_ability_new","params":{"at_root":0.0,"key":"act3autochess_equip_acarm134_ability","sp":2.0}}]},{"id":"chess_item_4_09_e_b","family":"chess_item_4_09_e_a","name":"莱塔尼亚小鼓","tier":4,"quality":"advanced","consumable":false,"grantsBond":"lethaniaShip","copiesEquipmentBonds":false,"description":"携带者攻击范围内每次有单位被击倒时回复4技力","effects":[{"key":"char_dynamic_ability_new","params":{"at_root":0.0,"key":"act3autochess_equip_acarm134_ability","sp":4.0}}]},{"id":"chess_item_4_10_e_a","family":"chess_item_4_10_e_a","name":"谢拉格不融冰","tier":4,"quality":"base","consumable":false,"grantsBond":"kjeragShip","copiesEquipmentBonds":false,"description":"造成伤害时有12%概率对目标施加1.5秒的寒冷","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1vautochess_equip_acarm003_global_buff","prob":0.12,"cold":1.5}}]},{"id":"chess_item_4_10_e_b","family":"chess_item_4_10_e_a","name":"谢拉格不融冰","tier":4,"quality":"advanced","consumable":false,"grantsBond":"kjeragShip","copiesEquipmentBonds":false,"description":"造成伤害时有20%概率对目标施加1.5秒的寒冷","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1vautochess_equip_acarm003_global_buff","prob":0.2,"cold":1.5}}]},{"id":"chess_item_4_11_e_a","family":"chess_item_4_11_e_a","name":"可靠怀表","tier":4,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者技能开启所需技力-20%，但技能期间攻击速度-25%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm137_global_buff","sp_cost_scale":0.8,"sp_cost_min":3.0,"attack_speed":-0.25}}]},{"id":"chess_item_4_11_e_b","family":"chess_item_4_11_e_a","name":"可靠怀表","tier":4,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者技能开启所需技力-40%，但技能期间攻击速度-25%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm137_global_buff","sp_cost_scale":0.6,"sp_cost_min":3.0,"attack_speed":-0.25}}]},{"id":"chess_item_4_12_e_a","family":"chess_item_4_12_e_a","name":"驱逐者警棍","tier":4,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者对受到晕眩、冻结、恐惧等异常效果影响的敌人造成的伤害提升30%，若与“驱逐者瓦斯”同时持有则组合为“驱逐者防暴装备”","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm144_global_buff","damage_scale":1.3}}]},{"id":"chess_item_4_13_e_a","family":"chess_item_4_13_e_a","name":"动能单手弩","tier":4,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"造成伤害时有30%概率使该次攻击力提升至130%；若与“动能加速器”同时持有则组合为“动能轰击弩”","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm150_global_buff","prob":0.3,"atk_scale":1.3}}]},{"id":"chess_item_4_14_e_a","family":"chess_item_4_14_e_a","name":"汲取者之喙","tier":4,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"每次造成伤害时回复相当于造成伤害5%的生命值；若与“汲取者之心”同时持有则组合为“汲取者之镰”","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm152_global_buff","heal_scale":0.05}}]},{"id":"chess_item_4_15_e_a","family":"chess_item_4_15_e_a","name":"一次性促销券","tier":4,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，在调度中心出现3件装备，免费获取其中1件（不高于当前调度中心等级）","effects":[{"key":"use_equip_spe_goods_equip","params":{"option_count":3.0,"select_count":1.0}}]},{"id":"chess_item_4_15_e_b","family":"chess_item_4_15_e_a","name":"一次性促销券","tier":4,"quality":"advanced","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，在调度中心出现6件装备，免费获取其中2件（不高于当前调度中心等级）","effects":[{"key":"use_equip_spe_goods_equip","params":{"option_count":6.0,"select_count":2.0}}]},{"id":"chess_item_5_01_e_a","family":"chess_item_5_01_e_a","name":"双模机械臂","tier":5,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"攻击力+30%，自身造成物理和法术伤害时，伤害类型转化为弱点伤害","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm067_global_buff"}},{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.3}}]},{"id":"chess_item_5_01_e_b","family":"chess_item_5_01_e_a","name":"双模机械臂","tier":5,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"攻击力+50%，自身造成物理和法术伤害时，伤害类型转化为弱点伤害","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm067_global_buff"}},{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.5}}]},{"id":"chess_item_5_02_e_a","family":"chess_item_5_02_e_a","name":"信标","tier":5,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时目标干员和本装备销毁，在调度中心出现2名与目标干员同等阶的干员，免费获取其中1名\n若在同盟模拟中且存在其他队友，下个休整期向相应盟约人数最多的队友发送1个原干员\n相应盟约人数相同则随机发送\n无法装备给自编干员","effects":[{"key":"equip_tier_recr_gift","params":{"refresh_cnt":2.0,"choice_cnt":1.0}}]},{"id":"chess_item_5_03_e_a","family":"chess_item_5_03_e_a","name":"拟态物质","tier":5,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，若已拥有至少2名该初始干员，则再获得1名该初始干员；否则随机获得1名同阶干员","effects":[{"key":"use_equip_reward_same_tier","params":{}}]},{"id":"chess_item_5_04_e_a","family":"chess_item_5_04_e_a","name":"博士投影","tier":5,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备后下个回合开始时销毁，并使该干员晋升为精锐干员","effects":[{"key":"equip_round_start_upgrade_char","params":{}}]},{"id":"chess_item_5_04_e_b","family":"chess_item_5_04_e_a","name":"博士投影","tier":5,"quality":"advanced","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，立即使该干员晋升为精锐干员","effects":[{"key":"use_equip_upgrade_char","params":{}}]},{"id":"chess_item_5_05_e_a","family":"chess_item_5_05_e_a","name":"天马之盔","tier":5,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"生命上限+60%，若与“天马之枪”同时持有则组合为“天马之耀”","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","max_hp":0.6}}]},{"id":"chess_item_5_06_e_a","family":"chess_item_5_06_e_a","name":"投机骰子","tier":5,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，从3个指令中选择1个替换当前指令","effects":[{"key":"equip_destory_skill_pool","params":{"choice_event":"skill_change_1"}}]},{"id":"chess_item_5_07_e_a","family":"chess_item_5_07_e_a","name":"电流维式重锤","tier":5,"quality":"base","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+30%；造成伤害时有5%概率使目标获得1层麻痹，且对麻痹的敌人造成伤害时无视其30%防御和法术抗性","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.3}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm140_global_buff","palsy_prob":0.05,"def_penetrate":0.3,"magic_resist_penetrate":0.3,"big_hammer":"none"}}]},{"id":"chess_item_5_07_e_b","family":"chess_item_5_07_e_a","name":"电流维式重锤","tier":5,"quality":"advanced","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"攻击力+50%；造成伤害时有5%概率使目标获得1层麻痹，且对麻痹的敌人造成伤害时无视其30%防御和法术抗性","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.5}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm140_global_buff","palsy_prob":0.05,"def_penetrate":0.3,"magic_resist_penetrate":0.3,"big_hammer":"none"}}]},{"id":"chess_item_5_08_e_a","family":"chess_item_5_08_e_a","name":"佣兵名牌","tier":5,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"每有一种激活的盟约，使携带者攻击力+6%、生命上限+6%（最多叠加8次）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm141_global_buff","max_layer":8.0,"atk":0.06,"hp":0.06}}]},{"id":"chess_item_5_08_e_b","family":"chess_item_5_08_e_a","name":"佣兵名牌","tier":5,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"每有一种激活的盟约，使携带者攻击力+12%、生命上限+12%（最多叠加8次）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm141_global_buff","max_layer":8.0,"atk":0.12,"hp":0.12}}]},{"id":"chess_item_5_09_e_a","family":"chess_item_5_09_e_a","name":"人事部记录","tier":5,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，立刻特殊刷新1次调度中心，优先出现拥有该干员第一盟约的干员（不高于当前调度中心等级）","effects":[{"key":"equip_use_main_bond","params":{}}]},{"id":"chess_item_5_10_e_a","family":"chess_item_5_10_e_a","name":"瓶装烈性反应","tier":5,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者对处于元素爆发状态的敌人造成的伤害额外增加30%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm158_global_buff","damage_scale":1.3}}]},{"id":"chess_item_5_10_e_b","family":"chess_item_5_10_e_a","name":"瓶装烈性反应","tier":5,"quality":"advanced","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者对处于元素爆发状态的敌人造成的伤害额外增加50%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm158_global_buff","damage_scale":1.5}}]},{"id":"chess_item_5_11_e_a","family":"chess_item_5_11_e_a","name":"不退者力场","tier":5,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"阻挡数+2，每阻挡一个单位自身生命上限和防御力提升20%，若与“不退者之盾”同时持有则组合为“不退者卫护系统”","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm147_global_buff","block_cnt":2.0,"hp_cell":0.2,"def_cell":0.2}}]},{"id":"chess_item_5_12_e_a","family":"chess_item_5_12_e_a","name":"驱逐者瓦斯","tier":5,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者攻击范围内的敌人受到的晕眩、冻结、恐惧等异常状态影响时间提高100%，若与“驱逐者警棍”同时持有则组合为“驱逐者防暴装备”","effects":[{"key":"char_dynamic_ability_new","params":{"at_root":0.0,"key":"act3autochess_equip_acarm143_ability","one_minus_status_resistance":1.0}}]},{"id":"chess_item_6_01_e_a","family":"chess_item_6_01_e_a","name":"天马之枪","tier":6,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"攻击力+50%，若与“天马之盔”同时持有则组合为“天马之耀”","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.5}}]},{"id":"chess_item_6_02_e_a","family":"chess_item_6_02_e_a","name":"人事部文档","tier":6,"quality":"base","consumable":true,"grantsBond":null,"copiesEquipmentBonds":false,"description":"装备时销毁，最大可部署人数变为9","effects":[{"key":"equip_use_deploy","params":{"count":9.0}}]},{"id":"chess_item_6_03_e_a","family":"chess_item_6_03_e_a","name":"变形同构体","tier":6,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":true,"description":"携带者获得额外盟约（由另一件携带装备而定）\n具体对应关系可在模拟中查看本装备天赋栏","effects":[]},{"id":"chess_item_6_05_e_a","family":"chess_item_6_05_e_a","name":"驱逐者防暴装备","tier":6,"quality":"combo","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"携带者攻击范围内的敌人受到的晕眩、冻结、恐惧等异常状态影响时间提高100%，且对受这类异常状态影响的敌人造成伤害提升30%；携带者处于技能期间时，每次施加这类异常状态时有50%概率将其传递给附近另一名敌人","effects":[{"key":"char_dynamic_ability_new","params":{"at_root":0.0,"key":"act3autochess_equip_acarm143_ability","one_minus_status_resistance":1.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm144_global_buff","damage_scale":1.3}},{"key":"char_dynamic_ability_new","params":{"key":"act3autochess_equip_acarm145_ability","ab_buff_duration":3.0,"prob":0.5,"at_root":1.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm145_global_buff"}}]},{"id":"chess_item_6_06_e_a","family":"chess_item_6_06_e_a","name":"不退者卫护系统","tier":6,"quality":"combo","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"免疫晕眩、冻结等特殊状态，阻挡数+2，每阻挡一个单位自身生命上限和防御力提升20%；携带者开启技能时对自身周围范围内敌人产生一次诱导，持续3秒","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm059_global_buff","hp_ratio":0.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm147_global_buff","block_cnt":2.0,"hp_cell":0.2,"def_cell":0.2}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm148_global_buff","attract_duration":3.0,"range_radius":1.5}},{"key":"char_dynamic_ability_new","params":{"key":"act3autochess_equip_acarm148_ability","at_root":1.0}}]},{"id":"chess_item_6_07_e_a","family":"chess_item_6_07_e_a","name":"动能加速器","tier":6,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"每次攻击或治疗时攻击速度+2（最高60层）；若与“动能单手弩”同时持有则组合为“动能轰击弩”","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm149_global_buff","attack_speed":2.0,"layer_max":60.0}}]},{"id":"chess_item_6_08_e_a","family":"chess_item_6_08_e_a","name":"动能轰击弩","tier":6,"quality":"combo","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"造成伤害时有30%概率使攻击力提升至130%；每次攻击后攻击速度+2（最高60层），攻击速度叠加达到上限后每次攻击时有30%概率对攻击范围内随机敌人造成自身攻击力100%的范围物理伤害","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm149_global_buff","attack_speed":2.0,"layer_max":60.0,"prob":0.3,"splash_cd":0.5,"atk_scale":1.0,"range_radius":1.5,"have_splash_damage":1.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm150_global_buff","prob":0.3,"atk_scale":1.3}},{"key":"char_dynamic_ability_new","params":{"at_root":0.0,"key":"act3autochess_equip_acarm151_ability"}}]},{"id":"chess_item_6_09_e_a","family":"chess_item_6_09_e_a","name":"汲取者之心","tier":6,"quality":"base","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"攻击力+30%，攻击速度+30，每秒流失1%最大生命值（不会降至0）；若与“汲取者之喙”同时持有则组合为“汲取者之镰”","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm153_global_buff","atk":0.3,"attack_speed":30.0,"hp_ratio_base":0.01}}]},{"id":"chess_item_6_10_e_a","family":"chess_item_6_10_e_a","name":"汲取者之镰","tier":6,"quality":"combo","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"攻击力+30%，攻击速度+30，每秒流失1%最大生命值（不会降至0），每次造成伤害时回复相当于造成伤害5%的生命值；携带者处于技能期间时上述效果翻倍且自身无法被治疗","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm152_global_buff","heal_scale":0.05,"can_double":1.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm153_global_buff","atk":0.3,"attack_speed":30.0,"hp_ratio_base":0.01,"can_double":1.0}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm154_global_buff"}}]},{"id":"chess_item_6_11_e_a","family":"chess_item_6_11_e_a","name":"终极维式重锤","tier":6,"quality":"base","consumable":false,"grantsBond":"victoriaShip","copiesEquipmentBonds":false,"description":"携带者获得当前场上所有维式重锤特殊效果，且每有一种带有特殊效果的维式重锤自身攻击力额外+20%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_equip_acarm079_global_buff","hammer_1":"chess_item_4_05_e","hammer_2":"chess_item_3_08_e","hammer_3":"chess_item_3_09_e","hammer_4":"chess_item_2_03_e","hammer_5":"chess_item_5_07_e","damage_scale":0.1,"undeadable_duration":8.0,"attack_speed":30.0,"prob":0.1,"disarmed_duration":2.0,"palsy_prob":0.05,"def_penetrate":0.3,"magic_resist_penetrate":0.3,"atk_per_hammer":0.2}}]},{"id":"chess_item_6_12_e_a","family":"chess_item_6_12_e_a","name":"天马之耀","tier":6,"quality":"combo","consumable":false,"grantsBond":null,"copiesEquipmentBonds":false,"description":"生命上限+60%，每秒恢复8%最大生命值；攻击力+50%，造成伤害时额外造成攻击力30%真实伤害","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.5,"max_hp":0.6}},{"key":"env_gbuff_new_with_verify","params":{"key":"act3autochess_equip_acarm156_global_buff","atk_scale":0.3,"hp_recovery_per_sec_by_max_hp_ratio":0.08}}]}],"strategies":[{"id":"band_clementia","name":"克莱门莎","type":"BONDRELEVANT","hp":26,"description":"【崇高牺牲】\n被动效果：【阿戈尔】干员被击倒时，使已激活的【阿戈尔】盟约叠加等同于该干员等阶的层数","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_band13_buff","bond_type":"bond_by_id","bond_id":"egirShip","bond_add_type":"by_charlevel"}}],"stackMeta":{"kind":"egir_death","needsTarget":false,"badge":"阿戈尔倒地叠层"}},{"id":"band_damaztic","name":"“变形者集群”","type":"GENERAL","hp":22,"description":"【变形同构】\n被动效果：每5回合获得1件特殊装备<变形同构体>\n<变形同构体>：与特定装备一同装备时装备者将视为特定盟约成员","effects":[{"key":"preparation_start_gain_chess_from_round","params":{"round":5.0,"count":1.0,"type":"equip","chess":"chess_item_6_03_e_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":10.0,"count":1.0,"type":"equip","chess":"chess_item_6_03_e_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":15.0,"count":1.0,"type":"equip","chess":"chess_item_6_03_e_a"}}],"stackMeta":{"kind":"iso_hint","needsTarget":false,"badge":"每5回合同构体"}},{"id":"band_evolve","name":"大嘴莫布","type":"GENERAL","hp":26,"description":"【全场聚焦】\n拖拽使用（消耗1）：选择一名我方干员，下次战斗开始时变为精锐干员，持续至战斗结束","effects":[{"key":"skill_mark_char_inst_tag","params":{"tag":"eff_band14","cond":"gold"}}],"stackMeta":{"kind":"temp_elite","needsTarget":true,"badge":"临时晋升精锐"}},{"id":"band_gain","name":"铃兰","type":"GENERAL","hp":20,"description":"【御守之力】\n拖拽使用（消耗0）：选择一名我方干员，触发该干员的<获得时>类特质","effects":[{"key":"skill_trigger_garr_event","params":{"event":"SERVER_GAIN","count":1.0}}],"stackMeta":{"kind":"trigger_gain","needsTarget":true,"badge":"触发获得特质"}},{"id":"band_jenga","name":"但书","type":"GENERAL","hp":26,"description":"【条文修正】\n第4回合解锁\n拖拽使用（消耗0）：选择一名我方干员，使该干员已激活的所有盟约层数+9（冷却3回合）","effects":[],"stackMeta":{"kind":"prep_target_add","needsTarget":true,"amount":9,"badge":"指定干员+9层"}},{"id":"band_limit","name":"坚雷","type":"GENERAL","hp":25,"description":"【正直教官】\n拖拽使用（消耗0）：选择一名我方干员，使其在下场战斗中卫戍能力的叠层上限提升，数量等同于当前回合数","effects":[{"key":"skill_layer_limit_grow_round","params":{"skill_target_chess":1.0,"skill_target_effect":"map_v079_squad_01"}}],"stackMeta":{"kind":"cap_round","needsTarget":true,"badge":"上限+回合数"}},{"id":"band_mech","name":"森蚺","type":"GENERAL","hp":29,"description":"【暴躁铁皮】\n被动效果：第1回合获得1名可以装备4件装备的特殊干员<“暴躁铁皮”>","effects":[{"key":"preparation_start_gain_chess_from_round","params":{"round":1.0,"count":1.0,"type":"char","chess":"chess_char_5_22_a"}}],"stackMeta":{"kind":"mech_hint","needsTarget":false,"badge":"赠送4槽铁皮"}},{"id":"band_pith","name":"Pith","type":"GENERAL","hp":24,"description":"【优等生】\n被动效果：第1回合获得1名可以造成神经、灼燃、凋亡损伤的特殊干员，其属于【调和】盟约\n【调和】：激活时使场上核心盟约的激活人数+1，【调和】干员享受已激活的核心盟约的效果","effects":[{"key":"preparation_start_gain_chess_from_round","params":{"round":1.0,"count":1.0,"type":"char","chess":"chess_char_3_22_a"}}],"stackMeta":{"kind":"harmony_hint","needsTarget":false,"badge":"赠送调和干员"}},{"id":"band_prepfin","name":"苏苏洛","type":"GENERAL","hp":21,"description":"【强制休整】\n拖拽使用（消耗0）：选择一名我方干员，使该干员的<休整期结束时>类特质本回合可以额外触发一次","effects":[{"key":"skill_garr_event_extra_exec","params":{"event":"SERVER_PREP_FIN","count":1.0,"skill_target_chess":1.0,"skill_target_effect":"map_v079_squad_01"}}],"stackMeta":{"kind":"trigger_prepfin","needsTarget":true,"badge":"额外休整结束"}},{"id":"band_sell","name":"三船光平","type":"GENERAL","hp":22,"description":"【东之极道】\n拖拽使用（消耗0）：选择一名我方干员，将其出售并为所有已激活盟约叠加等同于该干员等阶的层数","effects":[{"key":"skill_sell_char_bond_layer","params":{}}],"stackMeta":{"kind":"sell_target","needsTarget":true,"badge":"出售按阶叠层"}},{"id":"band_takecare","name":"华法琳","type":"GENERAL","hp":24,"description":"【重点监护】\n被动效果：战斗开始时，使场上每个不同等阶的1个随机我方干员所属的已激活盟约层数+1\n调度中心等级达到3级、5级时升级使盟约层数额外+1","effects":[{"key":"prep_finish_char_bond_add_layer","params":{"layer":1.0,"count":0.0,"delta":0.0,"max":1.0}}],"stackMeta":{"kind":"battle_start_random","needsTarget":false,"badge":"每阶开战叠层"}},{"id":"band_amedic","name":"Touch","type":"GENERAL","hp":28,"description":"【外勤医疗】\n被动效果：所有玩家场上出现一名<预备干员-医疗>；战斗开始时，若场上至少有2名精锐干员，则替换为<Touch>","effects":[{"key":"auto_chess_change_map","params":{"common_condition":"condition_golden_chess_le","cnt":1.0,"char_605_cmedic#1":1.0,"char_605_cmedic#2_multi_only":1.0,"char_605_cmedic#3":1.0,"char_605_cmedic#4_multi_only":1.0,"char_613_acmedc#1":0.0,"char_613_acmedc#2_multi_only":0.0,"char_613_acmedc#3":0.0,"char_613_acmedc#4_multi_only":0.0}},{"key":"auto_chess_change_map","params":{"common_condition":"condition_golden_chess_ge","cnt":2.0,"char_613_acmedc#1":1.0,"char_613_acmedc#2_multi_only":1.0,"char_613_acmedc#3":1.0,"char_613_acmedc#4_multi_only":1.0,"char_605_cmedic#1":0.0,"char_605_cmedic#2_multi_only":0.0,"char_605_cmedic#3":0.0,"char_605_cmedic#4_multi_only":0.0}}],"stackMeta":null},{"id":"band_amiya","name":"阿米娅","type":"GENERAL","hp":25,"description":"【众志合一】\n被动效果：场上存在3、4或5种以上激活盟约时，所有干员攻击力、生命上限分别+20%/30%/40%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_band2_buff","atk_1":0.2,"atk_2":0.3,"atk_3":0.4,"max_hp_1":0.2,"max_hp_2":0.3,"max_hp_3":0.4,"value_1":3.0,"value_2":4.0,"value_3":5.0}}],"stackMeta":null},{"id":"band_bonus","name":"复奏","type":"GENERAL","hp":18,"description":"【二重奏】\n被动效果：每回合首次晋升精锐干员时，获得1次额外的晋升奖励","effects":[{"key":"promote_char_extra_award","params":{"n":1.0,"count":1.0}}],"stackMeta":null},{"id":"band_breakaway","name":"Misery","type":"GENERAL","hp":27,"description":"【消解空间】\n拖拽使用（消耗0）：选择一名我方干员，下场战斗开始后首次受到伤害时使其击倒，并召唤整备区最右侧干员","effects":[{"key":"skill_mark_char_inst_tag","params":{"tag":"eff_band22"}}],"stackMeta":null},{"id":"band_cannot","name":"坎诺特","type":"GENERAL","hp":27,"description":"【利滚利】\n被动效果：每回合剩余的资金可以继承，剩余至少5资金时，每回合额外获得1资金","effects":[{"key":"coin_carry_over","params":{"capital":5.0,"interest":1.0,"max":1.0}}],"stackMeta":null},{"id":"band_closeout","name":"拜松","type":"GENERAL","hp":23,"description":"【打包速递】\n点击使用（消耗9）：获得当前调度中心中的所有干员，每回合休整期结束时指令消耗资金-1，使用后指令重置并可再次使用","effects":[{"key":"skill_cost_round_grow_reset_on_use","params":{"delta":1.0}},{"key":"skill_gain_all_shop_char","params":{}}],"stackMeta":null},{"id":"band_copy","name":"夕","type":"GENERAL","hp":28,"description":"【幻画为真】\n拖拽使用（消耗0）：选择一名我方干员，获得他的复制体，包括精锐状态和携带的装备（每场模拟限1次）","effects":[{"key":"skill_copy_char_with_equip","params":{}}],"stackMeta":null},{"id":"band_dance","name":"妮芙","type":"GENERAL","hp":28,"description":"【溃心领域】\n拖拽使用（消耗0）：选择一个可用地块，战斗开始后首次经过该地块的敌人获得恐惧，持续3秒（每回合限1次）\n第4、8、12回合时升级，增加使用次数","effects":[{"key":"skill_mark_pos_grow_use_cnt","params":{"use_count":0.0,"add_count":0.0,"tag":"eff_band19"}}],"stackMeta":null},{"id":"band_ducklord","name":"鸭爵","type":"GENERAL","hp":29,"description":"【“神秘顾客”】\n被动效果：从第5回合起，你和队友遭遇的部分敌人可能会替换为<鸭爵>、<高普尼克>、<流泪小子>、<圆仔>，击倒这些敌人可以获得1资金奖励（包括联防阶段）","effects":[{"key":"round_start_all_player_change_enemy_2","params":{"min":0.0,"max":2.0,"enemylist":"enemy_2002_bearmi_2,enemy_2034_sythef_2,enemy_2085_skzjxd_2,enemy_2001_duckmi_2","round":5.0,"count":1.0,"minweight":0.6,"maxweight":0.99}}],"stackMeta":null},{"id":"band_emperor","name":"大帝","type":"GENERAL","hp":26,"description":"【加急调派】\n被动效果：我方干员每次部署后都会使自身在本场战斗内的再部署时间-50%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_band16_buff","respawn_time":-0.5,"value":0.0}}],"stackMeta":null},{"id":"band_equipment","name":"Mechanist","type":"GENERAL","hp":29,"description":"【精巧设计】\n被动效果：每回合首次装备合并进阶时，在调度中心出现3件装备（可能出现更高一阶的装备）免费获取其中1件\n点击使用（消耗0）：使调度中心出现1件新的装备并替换（每回合限2次）","effects":[{"key":"skill_change_shop_equip","params":{}},{"key":"promote_equip_extra_award","params":{"n":1.0,"count":3.0,"select_count":1.0}}],"stackMeta":null},{"id":"band_fang","name":"芬","type":"GENERAL","hp":24,"description":"【协力共进】\n被动效果：第8、10、12、14回合进入休整期时获得1个<信标>\n<信标>：装备时销毁携带干员，在调度中心出现2名同等阶干员，免费获得其中1名；被销毁干员在下回合传递给对应盟约人数最多的队友","effects":[{"key":"preparation_start_gain_chess_from_round","params":{"round":8.0,"count":1.0,"type":"equip","chess":"chess_item_5_02_e_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":10.0,"count":1.0,"type":"equip","chess":"chess_item_5_02_e_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":12.0,"count":1.0,"type":"equip","chess":"chess_item_5_02_e_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":14.0,"count":1.0,"type":"equip","chess":"chess_item_5_02_e_a"}}],"stackMeta":null},{"id":"band_fund","name":"小贾斯汀","type":"GENERAL","hp":23,"description":"【私募基金】\n点击使用（消耗0）：随机获得1-6资金（冷却回合数等同于获得资金）","effects":[{"key":"skill_gain_gold_cd_by_gold","params":{"mingold":1.0,"maxgold":6.0}}],"stackMeta":null},{"id":"band_high","name":"渡桥","type":"GENERAL","hp":30,"description":"【专享情报】\n点击使用（消耗3）：进行一次特殊刷新：此次刷新出现的干员优先为已部署在场上的干员（每场模拟限1次）","effects":[{"key":"skill_refresh_shop_board_char","params":{}}],"stackMeta":null},{"id":"band_ioleta","name":"伊奥莱塔·罗素","type":"GENERAL","hp":29,"description":"【统御号令】\n被动效果：战斗开始时，场上每有1名精锐干员，精锐干员的攻击力、生命上限+10%","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act2autochess_band3_buff","atk_per_cnt":0.1,"max_hp_per_cnt":0.1}}],"stackMeta":null},{"id":"band_jesica","name":"杰西卡","type":"GENERAL","hp":22,"description":"【集结指示】\n被动效果：在第4、7、10、13回合进入休整期时获得1个<寻呼模块>\n<寻呼模块>：装备时销毁，在调度中心出现至多3名拥有该干员第一盟约的其他干员，免费获取其中1名（等阶不高于当前调度中心）","effects":[{"key":"preparation_start_gain_chess_from_round","params":{"round":4.0,"count":1.0,"type":"equip","chess":"chess_item_4_01_e_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":7.0,"count":1.0,"type":"equip","chess":"chess_item_4_01_e_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":10.0,"count":1.0,"type":"equip","chess":"chess_item_4_01_e_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":13.0,"count":1.0,"type":"equip","chess":"chess_item_4_01_e_a"}}],"stackMeta":null},{"id":"band_lmlee","name":"老鲤","type":"GENERAL","hp":27,"description":"【得闲饮茶】\n被动效果：第1、2回合的资金暂存至第3回合发放；第3回合进入休整期时，获得2、4阶随机干员各1名","effects":[{"key":"give_coin_in_round","params":{"round":1.0,"coin":0.0}},{"key":"give_coin_in_round","params":{"round":2.0,"coin":0.0}},{"key":"give_coin_in_round","params":{"round":3.0,"coin":15.0}},{"key":"prep_start_gain_chess_from_pool_in_round","params":{"round":3.0,"type":"char","pool":"pool_chess_shop_2_reward","count":1.0}},{"key":"prep_start_gain_chess_from_pool_in_round","params":{"round":3.0,"type":"char","pool":"pool_chess_shop_4_reward","count":1.0}}],"stackMeta":null},{"id":"band_mess","name":"昆图斯","type":"GENERAL","hp":24,"description":"【不稳定要素】\n第4回合解锁\n拖拽使用（消耗0）：选择一名我方干员，立即使其变为更高一阶的随机干员（最高不超过6阶）","effects":[],"stackMeta":null},{"id":"band_price","name":"天空盒","type":"GENERAL","hp":28,"description":"【内部货源】\n点击使用（消耗0）：下一件购买的装备价格-1（最多减至0）","effects":[{"key":"skill_next_equip_buy_discount","params":{"times":1.0,"count":1.0}}],"stackMeta":null},{"id":"band_protect","name":"信仰搅拌机","type":"GENERAL","hp":27,"description":"【献身护卫】\n第4回合解锁\n点击使用（消耗0）：自身目标生命值降至与场上最低的玩家相同并获得等同损失生命值的资金（至多10资金），在<休整期结束时>为该玩家回复等额目标生命值","effects":[],"stackMeta":null},{"id":"band_pudd","name":"布丁","type":"GENERAL","hp":23,"description":"【电气化！】\n拖拽使用（消耗1）：选择调度中心的一件装备使其立刻销毁，并在下次战斗开始时使场上所有还有空栏位的干员暂时获得该装备直到战斗结束（无法对<装备时销毁>的装备使用）","effects":[{"key":"skill_mark_shop_equip_tag","params":{"tag":"eff_band24"}}],"stackMeta":null},{"id":"band_qalaisa","name":"卡莱莎","type":"GENERAL","hp":26,"description":"【食腐之蝶】\n被动效果：我方干员被击倒时，场上剩余我方单位攻击力+20%（最大+200%，持续至被击倒或战斗结束）","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_band15_buff","atk":0.2,"max_stack_cnt":10.0}}],"stackMeta":null},{"id":"band_random","name":"“追随者们”","type":"GENERAL","hp":21,"description":"【好多委托！】\n被动效果：每次进入休整期时，从2个随机指令中选择1个并替换当前指令","effects":[{"key":"gain_band_skill_from_pool_in_prep","params":{"choice_event":"skill_change_2"}}],"stackMeta":null},{"id":"band_rich","name":"琳琅诗怀雅","type":"GENERAL","hp":24,"description":"【最佳品味】\n消耗资金达到60时解锁\n点击使用（消耗0）：随机获取当前调度中心内的1名干员\n消耗资金达到120时升级为获取2名","effects":[],"stackMeta":null},{"id":"band_sarkazb","name":"歌利亚","type":"GENERAL","hp":40,"description":"【坚不可摧】\n被动效果：初始目标生命值为40点","effects":[],"stackMeta":null},{"id":"band_shield","name":"桑葚","type":"GENERAL","hp":24,"description":"【药枚实验】\n拖拽使用（消耗0）：选择一名我方干员，在下次战斗开始时获得效果：每次攻击时有20%的概率获得1层护盾（最多1层）\n第7回合时效果升级","effects":[{"key":"skill_mark_char_inst_tag","params":{"tag":"eff_band17"}}],"stackMeta":null},{"id":"band_smith","name":"奥达","type":"GENERAL","hp":26,"description":"【全力熔铸】\n被动效果：在第3、6、9、12、14回合进入休整期时获得1件当前调度中心等级的随机装备","effects":[{"key":"prep_start_random_equip_in_round","params":{"round":3.0}},{"key":"prep_start_random_equip_in_round","params":{"round":6.0}},{"key":"prep_start_random_equip_in_round","params":{"round":9.0}},{"key":"prep_start_random_equip_in_round","params":{"round":12.0}},{"key":"prep_start_random_equip_in_round","params":{"round":14.0}}],"stackMeta":null},{"id":"band_substitute","name":"巫恋","type":"GENERAL","hp":25,"description":"【替身娃娃】\n被动效果：每回合首次出售初始干员时，改为与调度中心中随机1名干员交换","effects":[{"key":"sell_char_swap_shop_char","params":{"count":1.0}}],"stackMeta":null},{"id":"band_support","name":"雅拉","type":"GENERAL","hp":24,"description":"【人才锁定】\n点击使用（消耗1）：刷新调度中心，必定包含1名比当前调度中心等级更高一阶（最高不超过6阶）的干员（每回合限3次）","effects":[{"key":"skill_refresh_shop_high_tier","params":{"count":1.0,"lv_up":1.0}}],"stackMeta":null},{"id":"band_survive","name":"百炼嘉维尔","type":"GENERAL","hp":27,"description":"【意志鼓舞】\n拖拽使用（消耗0）：选择一名我方干员，下次战斗开始时立即击倒并复活，并获得额外2次复活次数","effects":[{"key":"skill_mark_char_inst_tag","params":{"tag":"eff_band12"}}],"stackMeta":null},{"id":"band_transfer","name":"风丸","type":"GENERAL","hp":25,"description":"【纸片替身】\n拖拽使用（消耗0）：选择一名调度中心内的干员，使其变为相同等阶的随机干员（每回合限2次）","effects":[{"key":"skill_transform_char_same_tier","params":{}}],"stackMeta":null},{"id":"band_treasure","name":"寻宝人","type":"GENERAL","hp":22,"description":"【宝藏探机】\n拖拽使用（消耗1）：选择一个可用地块，部署1个<“模拟宝藏”>（冷却3回合）\n<“模拟宝藏”>：被敌人触碰就会永久消失，战斗结束时若仍存在则获得额外1资金","effects":[{"key":"skill_add_pos_effect_enemy","params":{"enemy_id":"enemy_9038_achest","coin":1.0}}],"stackMeta":null},{"id":"band_upgrade","name":"缪尔赛思","type":"GENERAL","hp":28,"description":"【至纯凝结】\n拖拽使用（消耗0）：选择一名我方干员，立即使该干员晋升为精锐干员（每场模拟限1次）","effects":[{"key":"skill_upgrade_char","params":{}}],"stackMeta":null},{"id":"band_weakness","name":"陈","type":"GENERAL","hp":26,"description":"【以己之长】\n被动效果：所有干员造成的物理和法术伤害变为弱点伤害（根据敌人的防御力和法术抗性变更伤害类型），精锐干员额外获得攻击力+16%，攻击速度+16","effects":[{"key":"env_gbuff_new_with_verify","params":{"key":"act1autochess_band19_buff"}},{"key":"env_gbuff_new_with_verify","params":{"key":"attr_common_global_buff","atk":0.16,"attack_speed":16.0,"filter_autochess_golden":1.0}}],"stackMeta":null},{"id":"band_bond","name":"贾维","type":"BONDRELEVANT","hp":24,"description":"【团伙行动】\n被动效果：每回合内主动刷新4次调度中心后，获得1名【叙拉古】干员（等阶不高于当前调度中心），每回合至多触发1次","effects":[{"key":"refresh_shop_count_gain_coin_bond_char_chess","params":{"refresh_count":4.0,"bond":"siracusaShip","max_count":1.0}}],"stackMeta":null},{"id":"band_egir","name":"歌蕾蒂娅","type":"BONDRELEVANT","hp":23,"description":"【猎人战法】\n调度中心等级达到4级解锁\n点击使用（消耗1）：获得1名【阿戈尔】干员（等阶不高于当前调度中心）\n<在场6名不同【阿戈尔】干员> 效果替换为前3名【阿戈尔】干员首次被击倒时召唤整备区最右侧一名可部署至当前位置的【阿戈尔】干员","effects":[{"key":"auto_chess_effect_replace","params":{"bondeffect_egir":"bondeffect_egir_2"}}],"stackMeta":null},{"id":"band_harold","name":"哈洛德","type":"BONDRELEVANT","hp":23,"description":"【人才盲盒】\n被动效果：从第4回合开始每2回合获得1名【维多利亚】干员（等阶不高于当前调度中心）","effects":[{"key":"gain_bond_char_per_round","params":{"bond":"victoriaShip","round":4.0,"count":1.0,"preround":2.0}}],"stackMeta":null},{"id":"band_iberia","name":"引星棘刺","type":"BONDRELEVANT","hp":23,"description":"【出航时刻】\n拖拽使用（消耗1）：选择一名调度中心内的干员，使其替换为不高于该干员等阶的【伊比利亚】干员（每回合限2次）","effects":[{"key":"skill_remove_gain_bond_char","params":{"bond":"iberiaShip","in_shop":1.0}}],"stackMeta":null},{"id":"band_kazimier","name":"焰尾","type":"BONDRELEVANT","hp":25,"description":"【骑士团长】\n点击使用（消耗6）：获得1名【卡西米尔】干员（等阶不高于当前调度中心），每回合休整期结束时指令消耗资金-2，使用后指令重置并可再次使用\n<在场6名不同【卡西米尔】干员> 效果替换为【卡西米尔】干员阻挡时每2秒对周围敌人造成真实伤害并晕眩，未阻挡时攻击附带真实伤害","effects":[{"key":"skill_cost_round_grow_reset_on_use","params":{"delta":2.0}},{"key":"skill_gain_bond_char","params":{"count":1.0,"bond":"kazimierzShip"}},{"key":"auto_chess_effect_replace","params":{"bondeffect_kazimierz_2":"bondeffect_kazimierz"}}],"stackMeta":null},{"id":"band_kjerag","name":"休露丝","type":"BONDRELEVANT","hp":23,"description":"【雪域礼赠】\n被动效果：每回合首次购买的【谢拉格】干员消耗资金为1","effects":[{"key":"round_buy_bond_char_price","params":{"n":1.0,"bond":"kjeragShip","price":1.0}}],"stackMeta":null},{"id":"band_kjerag2","name":"耶拉","type":"BONDRELEVANT","hp":23,"description":"【不融信念】\n被动效果：在第4、7、10、13回合进入休整期时获得1名【谢拉格】干员<耶拉>\n<在场6名不同【谢拉格】干员> 效果替换为战斗开始时召唤可自主行动的“不眠雪山”，其攻击力和生命值随谢拉格层数提升而提升","effects":[{"key":"preparation_start_gain_chess_from_round","params":{"round":4.0,"count":1.0,"type":"char","chess":"chess_char_3_08_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":7.0,"count":1.0,"type":"char","chess":"chess_char_3_08_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":10.0,"count":1.0,"type":"char","chess":"chess_char_3_08_a"}},{"key":"preparation_start_gain_chess_from_round","params":{"round":13.0,"count":1.0,"type":"char","chess":"chess_char_3_08_a"}},{"key":"auto_chess_effect_replace","params":{"bondeffect_kjerag":"bondeffect_kjerag_2"}}],"stackMeta":null},{"id":"band_lethania","name":"车尔尼","type":"BONDRELEVANT","hp":24,"description":"【流动乐章】\n点击使用（消耗1）：获得1名【莱塔尼亚】干员（等阶不高于当前调度中心），每次使用后指令消耗资金永久+1","effects":[{"key":"skill_gain_bond_char","params":{"count":1.0,"bond":"lethaniaShip"}},{"key":"skill_cost_grow_per_use","params":{"count":1.0}}],"stackMeta":null},{"id":"band_mlynar","name":"玛恩纳","type":"BONDRELEVANT","hp":28,"description":"【业务指标】\n被动效果：每购买1名【卡西米尔】干员，下回合开始时资金+1，每回合至多3资金","effects":[{"key":"buy_bond_char_gain_coin","params":{"bond":"kazimierzShip","count":1.0,"max_count":3.0}}],"stackMeta":null},{"id":"band_pepe","name":"佩佩","type":"BONDRELEVANT","hp":23,"description":"【博学多通】\n被动效果：升级调度中心至2、4和6级后，获得1次特殊刷新：此次刷新出现的干员优先为【萨尔贡】干员","effects":[{"key":"shop_up_bond_refresh_once","params":{"bond":"sargonShip","cnt":0.0,"price":0.0,"lvlist":"2,4,6"}}],"stackMeta":null},{"id":"band_sargon","name":"娜仁图亚","type":"BONDRELEVANT","hp":24,"description":"【沙洲梦魇】\n被动效果：获得3名【萨尔贡】干员后使当前调度中心升级消耗资金-3，调度中心每个等级至多生效1次\n<在场6名不同【萨尔贡】干员> 效果替换为【萨尔贡】干员开启技能会使所有【萨尔贡】干员攻击力增加","effects":[{"key":"gain_bond_cnt_shop_up_discount","params":{"bond":"sargonShip","count":3.0,"value":3.0}},{"key":"auto_chess_effect_replace","params":{"bondeffect_sargon_2":"bondeffect_sargon"}}],"stackMeta":null},{"id":"band_siracusa","name":"裁度","type":"BONDRELEVANT","hp":26,"description":"【量体裁衣】\n被动效果：每回合首次主动刷新后获得1资金\n<在场6名不同【叙拉古】干员> 效果替换为【叙拉古】干员每次攻击时有一定概率为敌人随机附加一个异常状态，持续一定时间（受层数影响）；敌人存在2种或以上异常状态时，每秒对自身及周围的敌人造成真实伤害","effects":[{"key":"n_round_refresh_cnt_gain_coin","params":{"round":1.0,"refresh_count":1.0,"coin":1.0}},{"key":"auto_chess_effect_replace","params":{"bondeffect_siracusa":"bondeffect_siracusa_2"}}],"stackMeta":null},{"id":"band_ursus","name":"怒潮凛冬","type":"BONDRELEVANT","hp":26,"description":"【无惧风雪】\n点击使用（消耗5）：获得1名【乌萨斯】干员（等阶不高于当前调度中心），每次购买【乌萨斯】干员时指令消耗资金-1，使用后指令重置并可再次使用","effects":[{"key":"skill_gain_bond_char","params":{"count":1.0,"bond":"ursusShip"}},{"key":"skill_cost_reduce_on_buy_bond","params":{"bond":"ursusShip","count":1.0}}],"stackMeta":null},{"id":"band_victoria","name":"洛洛","type":"BONDRELEVANT","hp":25,"description":"【自发制造】\n被动效果：每购买3名【维多利亚】干员，获得1件随机装备（等阶不高于当前调度中心）\n<在场6名不同【维多利亚】干员> 效果替换为【维多利亚】干员技能开启后，周围八格干员同时享受该干员携带的装备效果，持续一定时间","effects":[{"key":"buy_bond_char_cnt_gain_equip","params":{"bond":"victoriaShip","count":3.0,"count2":1.0}},{"key":"auto_chess_effect_replace","params":{"bondeffect_victoria":"bondeffect_victoria_2"}}],"stackMeta":null},{"id":"band_yan","name":"杜遥夜","type":"BONDRELEVANT","hp":26,"description":"【广交豪杰】\n点击使用（消耗1）：刷新调度中心，优先刷新出1名【炎】干员（每回合限2次）","effects":[{"key":"skill_refresh_shop_bond_char","params":{"count":1.0,"bond":"yanShip"}}],"stackMeta":null},{"id":"band_yan2","name":"望","type":"BONDRELEVANT","hp":23,"description":"【黑白相易】\n拖拽使用（消耗1）：选择一名我方干员移除，获得1名不高于该干员等阶的【炎】干员\n<在场6名不同【炎】干员> 效果替换为战斗开始时收集【炎】干员部分属性召唤“炎佑”\n<在场9名不同【炎】干员> 效果改为召唤两只“炎佑”","effects":[{"key":"skill_remove_gain_bond_char","params":{"bond":"yanShip","in_shop":0.0}},{"key":"auto_chess_effect_replace","params":{"bondeffect_yan_2":"bondeffect_yan"}}],"stackMeta":null}]};


// --- src/maps.mjs ---
const BATTLEFIELD_TERRAIN = {
  "-": { kind: "void" },
  r: { kind: "ground", label: "地面", deployable: true },
  b: { kind: "fence", label: "围栏", deployable: true },
  h: { kind: "high", label: "高台", deployable: true, elevated: true },
  P: { kind: "high", label: "高台", deployable: true, elevated: true },
  D: { kind: "obstacle", label: "阻隔工事" },
  f: { kind: "passage", label: "通道" },
  E: { kind: "goal", label: "蓝门" },
  S: { kind: "spawn", label: "红门" },
  v: { kind: "special", label: "排气格栅", mark: "▦", deployable: true },
  w: { kind: "special", label: "深水区", mark: "≈", deployable: true },
  x: { kind: "special", label: "活性源石", mark: "◇", deployable: true },
  a: { kind: "special", label: "气流路径", mark: "↓", deployable: true },
  m: { kind: "special", label: "沼泽地段", mark: "≋", deployable: true },
  g: { kind: "special", label: "隐匿模块", mark: "◌", deployable: true },
  c: { kind: "special", label: "炮击落点", mark: "⊕", deployable: true },
  u: { kind: "special", label: "优化模块", mark: "»", deployable: true },
  W: { kind: "device", label: "源石流发生装置", mark: "↻" },
  C: { kind: "device", label: "盐坨子炮", mark: "⊕" },
};

// 常规战场按 B 站阵容编辑器的显示顺序和俯视方向排列。格子自左向右、自上而下。
// https://www.bilibili.com/toy/weishu-lineup/index.html
const BATTLEFIELD_MAPS = [
  ["01", "07", ["-DrrvrrfS", "-DrbbbbD-", "-brbvrrf-", "Errrr--rS"]],
  ["02", "08", ["-brrwrrfS", "-brrwbbD-", "-brbwbbD-", "ErrbrrrrS"]],
  ["03", "01", ["-brrrrrfS", "-brDbbrf-", "-brDDbrf-", "Err---rrS"]],
  ["04", "02", ["-rrrrrrfS", "-rbbrrrf-", "-rbbr--f-", "Errrr--rS"]],
  ["05", "03", ["---brrrfS", "---DrPPD-", "-PPrrbbD-", "ErrrrrrrS"]],
  ["06", "04", ["-DD---DfS", "-brrxrrf-", "-brrxrrf-", "Err---rrS"]],
  ["07", "05", ["--harr-fS", "--habr-f-", "--ha-r-f-", "Errr-rrrS"], "---W---W-"],
  ["07-boss", "05", ["--harrbfS", "--habrbf-", "--ha-rbf-", "Errr-rrrS"], "---W---W-"],
  ["08", "06", ["----hmrfS", "---hbmbD-", "--hbbmbD-", "ErrrrrrrS"]],
  ["09", "09", ["-rrrrrrfS", "-rbrgg-D-", "-r-rhg-D-", "Errr-grrS"]],
  ["10", "10", ["-hrrrrrfS", "-hrbrrr--", "-hrbrbrf-", "Errrcb-rS"], "----C----"],
  ["11", "11", ["-bbbrrrfS", "-rrrrbb--", "-rh-rrrf-", "Errrrb-fS"]],
  ["12", "12", ["-bbrru-fS", "-rrr-urf-", "-rrr-b---", "ErbrrurrS"]],
].map(([id, preview, tiles, devices = ""]) => makeBattlefield(id, preview, tiles, devices));

function makeBattlefield(id, preview, tiles, devices, mirrored = false) {
  const disabledCells = [];
  const highCells = [];
  tiles.forEach((row, y) => {
    [...row].forEach((tile, x) => {
      const terrain = BATTLEFIELD_TERRAIN[tile];
      if (!terrain.deployable) disabledCells.push(`${x},${y}`);
      if (terrain.elevated) highCells.push(`${x},${y}`);
    });
  });
  const name = "战场 " + id.replace("-boss", " Boss");
  return { id: mirrored ? id + "-mirror" : id, baseId: id, mirrored, name, preview, tiles, devices, cols: tiles[0].length, rows: tiles.length, disabledCells, highCells };
}

const reverseRow = row => [...row].reverse().join("");
const mirroredMaps = BATTLEFIELD_MAPS.map(map => makeBattlefield(
  map.id, map.preview, map.tiles.map(reverseRow), reverseRow(map.devices), true
));
function getBattlefieldMap(id) {
  return BATTLEFIELD_MAPS.find((map) => map.id === id) || mirroredMaps.find(map => map.id === id);
}
function mirrorBattlefield(state) {
  const map = getBattlefieldMap(state.mapId);
  if (!map) return;
  const next = getBattlefieldMap(map.mirrored ? map.baseId : map.id + "-mirror");
  state.mapId = next.id;
  state.disabledCells = [...next.disabledCells];
  if (state.highCells) state.highCells = [...next.highCells];
  for (const unit of state.units) {
    if (unit.zone !== "board" || !Number.isInteger(unit.x)) continue;
    unit.x = map.cols - 1 - unit.x;
    if (unit.facing === "left") unit.facing = "right";
    else if (unit.facing === "right") unit.facing = "left";
  }
  if (Number.isInteger(state.seaborn?.x)) state.seaborn.x = map.cols - 1 - state.seaborn.x;
}


// --- src/opStats.mjs ---
// Generated by scripts/fetch-prts-db.mjs from PRTS Wiki.

// Rows follow the field order in the OP_STATS decoder below.
const REGULATION_STAT_ROWS = [
  ["char_4207_branch",5,1,0,3,3,1.6,70,33,[55,2599,637,392,10],[50,3364,792,493,10,35],[[2,"cost",-1],[3,"redeploy",-4],[4,"hp",250],[6,"cost",-1]],[["UNY-X","“时间的痕迹”",[210,0,35,0],[300,0,53,0],[385,0,68,0]]]],
  ["char_127_estell",4,1,0,2,3,1.2,70,20,[55,1840,512,252,0],[50,2319,642,298,0,22],[[2,"cost",-1],[3,"redeploy",-4],[4,"hp",200],[6,"cost",-1]],[["CEN-Y","荒野地的饯别礼",[70,32,0,0],[100,43,0,0],[120,52,0,0]]]],
  ["char_143_ghost",5,1,0,2,3,1.2,70,21,[55,1878,520,274,0],[50,2380,659,331,0,23],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",27],[6,"cost",-1]],[["CEN-X","幽明烛光",[0,34,30,0],[0,52,42,0],[0,60,48,0]]]],
  ["char_496_wildmn",5,1,0,1,1,1,80,14,[55,1482,443,290,0],[50,1971,524,347,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[5,"redeploy",-10],[6,"cost",-1]],[["CHG-X","长枪替补套装",[0,40,0,0,"aspd",3],[0,50,0,0,"aspd",4],[0,60,0,0,"aspd",5]]]],
  ["char_185_frncat",4,1,0,1,1,1.25,70,20,[55,1750,505,290,10],[50,2182,607,339,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["AFT-X","美爪套装二象性",[160,20,0,0],[190,30,0,0],[220,35,0,0]]]],
  ["char_199_yak",4,1,0,3,3,1.2,70,19,[55,2216,313,478,5],[50,2954,358,618,5,21],[[2,"cost",-1],[3,"redeploy",-4],[4,"hp",250],[5,"redeploy",-6],[6,"cost",-1]],[["PRO-Y","父亲的袍子",[200,0,30,0,"block",1],[300,0,40,0,"block",1],[380,0,50,0,"block",1]]]],
  ["char_367_swllow",5,1,1,1,1,1,70,13,[55,1165,392,120,0],[50,1391,478,143,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",23],[5,"redeploy",-6],[6,"cost",-1]],[["MAR-Y","母爱的倒影",[100,24,0,0],[150,29,0,0],[180,33,0,0]]]],
  ["char_469_indigo",4,1,1,1,1,3,70,23,[55,1139,885,102,20],[50,1356,1054,113,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",36],[6,"cost",-1]],[["MSC-X","法杖保养套装",[0,45,0,0,"aspd",3],[0,59,0,0,"aspd",4],[0,70,0,0,"aspd",4]]]],
  ["char_328_cammou",4,1,1,1,1,1.3,70,20,[55,1073,259,98,15],[50,1340,300,114,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"aspd",6],[5,"redeploy",-6],[6,"cost",-1]],[["FUN-Y","大菲林脱敏实验",[0,15,10,0],[0,20,13,0],[0,25,15,0]]]],
  ["char_4166_varkis",5,1,0,2,3,1.2,80,23,[55,1872,544,258,0],[50,2373,691,310,0,25],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["CEN-Y","回家的路",[120,48,0,0],[170,58,0,0],[200,66,0,0]]]],
  ["char_492_quercu",5,1,1,1,1,1.6,70,12,[55,1236,366,143,20],[50,1539,433,164,25],[[2,"cost",-1],[3,"redeploy",-4],[4,"hp",160],[6,"cost",-1]],[["BLS-X","锈枝",[60,15,10,0],[90,20,15,0],[110,30,25,0]]]],
  ["char_347_jaksel",4,1,0,1,1,0.78,70,9,[55,1913,419,252,0],[50,2254,500,294,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",21],[6,"cost",-1]],[["FGT-X","D32钢椅",[120,20,10,0],[130,25,15,0],[140,30,20,0]]]],
  ["char_193_frostl",4,1,0,2,2,1.3,70,18,[55,1749,523,263,10],[50,2122,623,307,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"aspd",8],[5,"redeploy",-6],[6,"cost",-1]],[["LOR-X","不歇律动",[0,34,22,0],[0,41,30,0],[0,50,35,0]]]],
  ["char_325_bison",5,1,0,3,3,1.2,80,22,[55,2396,304,474,0],[50,3101,353,626,0,24],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["PRO-X","“一路以来”",[150,0,60,0],[200,0,75,0],[250,0,85,0]]]],
  ["char_4041_chnut",4,1,1,1,1,2.85,70,14,[55,964,304,79,10],[50,1091,366,95,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",15],[6,"cost",-1]],[["WDM-X","地上巡旅纪念灯",[50,15,0,0],[60,24,0,0],[70,30,0,0]]]],
  ["char_194_leto",5,1,0,2,2,1.3,70,19,[55,1707,522,297,10],[50,2098,631,351,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["LOR-Y","旧衣服",[0,40,25,0],[0,52,39,0],[0,59,50,0]]]],
  ["char_219_meteo",5,1,1,1,1,2.8,70,26,[55,1152,645,93,0],[50,1391,792,109,0,28],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",35],[5,"redeploy",-6],[6,"cost",-1]],[["ART-Y","无名的身份牌",[100,37,0,0],[150,52,0,0],[180,65,0,0]]]],
  ["char_140_whitew",5,1,0,2,2,1.3,70,19,[55,1759,526,288,10],[50,2162,635,341,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["LOR-X","“幼狼的牙齿”",[110,20,0,0,"aspd",4],[150,32,0,0,"aspd",5],[175,40,0,0,"aspd",6]]]],
  ["char_183_skgoat",4,1,1,1,1,1.9,70,14,[55,946,390,83,15],[50,1135,456,96,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",21],[6,"cost",-1]],[["DEC-Y","待确认的申请表",[90,0,20,0],[110,0,30,0],[130,0,38,0]]]],
  ["char_4169_caledo",5,1,0,3,3,1.6,70,23,[55,2454,450,352,10],[50,3221,550,463,10,25],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["PRP-X","“啊哈！”",[0,25,15,0],[0,38,31,0],[0,60,50,0]]]],
  ["char_499_kaitou",5,2,1,1,1,1.6,70,20,[60,948,471,89,10],[55,1205,549,105,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["PRI-X","凡石",[60,35,0,0],[70,50,0,0],[80,65,0,0]]]],
  ["char_129_bluep",5,2,1,1,1,1,70,13,[60,953,418,104,5],[55,1152,504,123,5],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",24],[6,"cost",-1]],[["MAR-Y","标准比色卡",[0,20,0,0,"aspd",2],[0,26,0,0,"aspd",3],[0,30,0,0,"aspd",4]]]],
  ["char_381_bubble",4,2,0,3,3,1.2,70,19,[60,2391,314,470,0],[55,3193,358,607,0,21],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",25],[5,"redeploy",-6],[6,"cost",-1]],[["PRO-X","泡泡闪光必杀剑",[180,0,50,0],[220,0,60,0],[250,0,65,0]]]],
  ["char_4139_papyrs",5,2,1,1,1,2.85,80,20,[60,1440,338,124,0],[55,1639,412,150,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["XAH-X","小小的种子",[0,38,23,0],[0,50,28,0],[0,60,33,0]]]],
  ["char_4211_snhunt",5,2,1,1,1,1.6,70,17,[60,1274,799,171,0],[55,1585,931,208,0,19],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",32],[6,"cost",-1]],[["HUN-X","过去的狩猎",[140,50,0,0],[180,65,0,0],[210,75,0,0]]]],
  ["char_237_gravel",4,2,0,1,1,0.93,18,8,[60,1107,352,281,0],[55,1352,430,323,0],[[2,"cost",-1],[3,"hp",160],[4,"redeploy",-2],[6,"cost",-1]],[["EXE-X","隐秘行动工具包",[100,0,40,0],[120,0,50,0],[135,0,60,0]]]],
  ["char_4031_liesel",5,2,1,1,1,2.9,70,33,[60,1174,638,101,15],[55,1442,745,119,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",32],[6,"cost",-1]],[["SPC-Y","“暮约”",[75,55,0,0,"cost",-8],[95,68,0,0,"cost",-8],[120,75,0,0,"cost",-8]]]],
  ["char_346_aosta",5,2,1,1,1,2.3,70,31,[60,1728,561,167,0],[55,2188,656,186,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["RPR-X","逃亡路上的应急小包",[120,35,0,0],[170,44,0,0],[200,50,0,0]]]],
  ["char_4198_christ",5,2,1,1,1,1.6,80,22,[60,960,469,93,10],[55,1219,546,111,15],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["PRI-X","“黑色”贩卖机",[60,35,0,0],[70,50,0,0],[80,65,0,0]]]],
  ["char_4114_harold",5,2,1,1,1,2.85,80,17,[60,1176,295,78,10],[55,1338,361,94,10],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["WDM-X","腿部护理套装",[70,20,0,0],[80,27,0,0],[90,32,0,0]]]],
  ["char_4165_ctrail",4,2,0,2,2,1.5,70,16,[60,1781,546,310,0],[55,2152,660,375,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[]],
  ["char_150_snakek",4,2,0,3,3,1.2,70,19,[60,2173,310,503,0],[55,2902,353,649,0,21],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",27],[5,"redeploy",-6],[6,"cost",-1]],[["PRO-X","超强棒球套装",[130,0,60,0],[150,0,70,0],[170,0,80,0]]]],
  ["char_258_podego",4,2,1,1,1,1.9,70,14,[60,930,408,80,15],[55,1112,474,93,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",21],[6,"cost",-1]],[["DEC-X","“不谢的苗圃”",[70,25,0,0],[90,35,0,0],[110,40,0,0]]]],
  ["char_1027_greyy2",5,2,1,1,1,2.1,70,24,[60,1274,517,190,10],[55,1598,598,226,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",32],[5,"redeploy",-6],[6,"cost",-1]],[["BOM-X","新型电控设备技术原型",[160,20,10,0],[200,30,12,0],[240,40,15,0]]]],
  ["char_4151_tinman",5,2,1,1,1,1.5,70,15,[60,851,366,80,25],[55,1040,441,94,30,17],[[2,"cost",-1],[4,"res",8],[6,"cost",-1]],[["ALC-X","“颅相学”",[80,20,0,0],[90,30,0,0],[100,35,0,0]]]],
  ["char_337_utage",4,2,0,1,1,1.2,70,22,[60,2583,575,265,0],[55,3257,667,302,0,24],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",23],[5,"redeploy",-6],[6,"cost",-1]],[["SBL-X","翻盖手机",[160,45,0,0],[210,55,0,0],[240,60,0,0]]]],
  ["char_4147_mitm",5,2,1,1,1,1,70,14,[60,1087,391,98,0],[55,1292,467,116,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"aspd",8],[5,"redeploy",-6],[6,"cost",-1]],[["TAC-Y","内敛锋芒",[100,25,0,0],[140,35,0,0],[150,40,0,0]]]],
  ["char_274_astesi",5,2,0,1,1,1.25,70,21,[60,1859,516,316,10],[55,2331,620,372,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",23],[5,"redeploy",-6],[6,"cost",-1]],[["AFT-Y","未卜星图",[0,25,25,0],[0,36,36,0],[0,42,42,0]]]],
  ["char_4163_rosesa",5,2,1,1,1,2.85,80,19,[60,1285,254,121,0],[55,1564,309,143,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["RIN-X","多彩盐漠生活",[70,25,0,0],[88,38,0,0],[100,47,0,0]]]],
  ["char_195_glassb",5,2,1,1,1,1.9,70,15,[60,991,413,84,15],[55,1199,490,99,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",23],[6,"cost",-1]],[["DEC-Y","读书笔记",[80,0,0,0,"aspd",3],[120,0,0,0,"aspd",4],[160,0,0,0,"aspd",5]]]],
  ["char_333_sidero",5,2,0,1,1,1.25,80,23,[60,2096,485,296,10],[55,2629,583,349,15],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["AFT-Y","漫游者的压舱石",[200,25,0,0],[270,30,0,0],[320,40,0,0]]]],
  ["char_135_halo",5,2,1,1,1,2.3,80,34,[60,1057,505,98,15],[55,1331,596,116,20],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[5,"atk",28],[6,"cost",-1]],[["CHA-Y","未组装的钟表",[50,45,0,0],[70,62,0,0],[120,74,0,0]]]],
  ["char_218_cuttle",5,2,1,1,1,2.7,70,21,[60,1163,846,101,0],[55,1403,1009,120,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",35],[6,"cost",-1]],[["DEA-X","枪支调试工具组",[70,65,0,0],[95,81,0,0],[121,91,0,0]]]],
  ["char_4078_bdhkgt",5,2,1,1,1,2.8,80,28,[60,1282,632,94,0],[55,1546,777,109,0,30],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["ART-Y","小石头",[100,37,0,0],[150,52,0,0],[180,65,0,0]]]],
  ["char_4047_pianst",5,3,0,3,3,1.6,80,27,[1,2247,500,461,15],[60,2900,593,548,15],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["AST-X","“日复一日”",[150,0,35,0],[225,0,50,0],[275,0,57,0]]]],
  ["char_426_billro",6,3,1,1,1,2,70,24,[1,1726,727,198,15],[60,1978,806,218,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",34],[6,"cost",-1]],[["PLX-X","风信子与匕首",[200,66,0,0],[230,76,0,0],[260,85,0,0]],["PLX-Y","乡音",[0,65,30,0],[0,85,35,0],[0,95,38,0]]]],
  ["char_4224_turdus",5,3,1,1,1,2.85,70,18,[1,1419,352,140,0],[60,1592,418,166,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",24],[6,"cost",-1]],[["XAH-X","“睡前故事”",[165,38,0,0],[185,50,0,0],[205,60,0,0]]]],
  ["char_4066_highmo",5,3,0,2,2,1.3,70,22,[1,1759,569,385,0],[60,2029,644,437,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"hp",160],[6,"cost",-1]],[["REA-X","“启航”",[160,0,0,0,"aspd",4],[230,0,0,0,"aspd",5],[300,0,0,0,"aspd",6]]]],
  ["char_4232_hbound",5,3,1,1,1,1.5,80,19,[1,916,373,84,30],[60,1098,439,96,30],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["ALC-X","看不见的大海",[100,20,0,0],[120,25,0,0],[130,30,0,0]]]],
  ["char_4222_taraxa",5,3,1,1,1,2.85,70,18,[1,1556,368,148,0],[60,1746,437,176,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",20],[6,"cost",-1]],[]],
  ["char_422_aurora",5,3,0,1,1,1.6,70,32,[1,3100,747,512,0],[60,3792,862,608,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",27],[6,"cost",-1]],[["HES-X","盾用摄制模块",[250,60,0,0],[320,75,0,0],[380,90,0,0]]]],
  ["char_4013_kjera",5,3,1,1,1,1.3,80,23,[1,1121,246,101,20],[60,1385,282,116,20],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["FUN-Y","以雪为线",[65,18,0,0],[90,23,0,0],[102,28,0,0]]]],
  ["char_174_slbell",5,3,1,1,1,1.6,70,12,[1,1251,356,89,25],[60,1515,411,99,25],[[2,"cost",-1],[3,"redeploy",-4],[4,"res",8],[6,"cost",-1]],[["UMD-X","“续针”",[100,0,0,0,"aspd",4],[140,0,0,0,"aspd",6],[180,0,0,0,"aspd",8]]]],
  ["char_4137_udflow",5,3,0,3,3,1.2,80,24,[1,2334,364,508,0],[60,3020,420,648,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["SPT-X","基于咖啡的神经活性剂",[0,38,30,0],[0,47,38,0],[0,52,43,0]]]],
  ["char_263_skadi",6,3,0,1,1,1.5,70,19,[1,2938,842,220,0],[60,3553,957,249,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",33],[6,"cost",-1]],[["DRE-X","往日残梦",[200,70,0,0],[270,90,0,0],[320,105,0,0]],["DRE-Y","潮湿的剑袋",[300,55,0,0],[400,75,0,0],[450,85,0,0]]]],
  ["char_423_blemsh",6,3,0,3,3,1.2,70,22,[1,2334,402,476,10],[60,2936,461,546,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["GUA-X","“长骑”",[230,53,0,0],[350,60,0,0],[460,69,0,0]],["GUA-Y","工匠团的回响",[160,35,35,0],[210,43,43,0],[270,50,50,0]]]],
  ["char_4026_vulpis",6,3,0,2,2,1.05,70,14,[1,1481,460,304,0],[60,1845,528,354,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["SOL-X","杀手也有假期",[175,35,0,0],[240,40,0,0],[300,45,0,0]],["SOL-Y","剑舞",[80,35,10,0],[105,47,15,0],[120,55,20,0]]]],
  ["char_427_vigil",6,3,1,1,1,1,70,17,[1,1439,378,130,0],[60,1648,434,146,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["TAC-X","叙拉古式入门礼",[150,20,15,0],[170,25,20,0],[180,30,25,0]],["TAC-Y","时光不再",[125,30,0,0],[140,40,0,0],[150,50,0,0]]]],
  ["char_4177_brigid",5,3,1,1,1,1,80,17,[1,1880,518,140,0],[60,2231,609,159,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["LPS-X","风的颜色",[150,18,0,0],[180,30,0,0],[210,40,0,0]]]],
  ["char_332_archet",6,3,1,1,1,1,70,14,[1,1364,427,146,0],[60,1590,494,163,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",27],[6,"cost",-1]],[["MAR-X","旧日重现",[90,32,0,0],[130,40,0,0],[160,48,0,0]],["MAR-Y","“明天的种子”",[0,17,17,0,"aspd",2],[0,22,22,0,"aspd",3],[0,24,24,0,"aspd",4]],["ISW-α","空弦特限证章",[0,32,0,0,"aspd",6],[0,45,0,0,"aspd",7],[0,55,0,0,"aspd",8]]]],
  ["char_4203_kichi",5,3,1,1,1,2.3,70,31,[1,1732,610,171,0],[60,2164,697,185,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",31],[6,"cost",-1]],[["RPR-X","可疑的宣传页",[110,37,0,0],[160,42,0,0],[190,52,0,0]]]],
  ["char_355_ethan",4,3,0,0,0,3.5,70,19,[1,1300,601,279,30],[60,1497,722,329,30],[[2,"cost",-1],[3,"redeploy",-4],[4,"hp",150],[5,"redeploy",-6],[6,"cost",-1]],[["AMB-X","超级喷漆套装",[160,35,0,0],[250,50,0,0],[300,60,0,0]]]],
  ["char_484_robrta",4,3,0,2,2,1.5,70,17,[1,1976,444,349,0],[60,2398,522,405,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",35],[6,"cost",-1]],[["CRA-X","半自动造型工具套组",[150,0,28,0],[200,0,38,0],[250,0,46,0]]]],
  ["char_1036_fang2",5,3,0,1,1,1,70,12,[1,1558,478,295,0],[60,2057,547,344,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[5,"redeploy",-6],[6,"cost",-1]],[["CHG-X","一往无前",[0,40,0,0,"aspd",3],[0,55,0,0,"aspd",4],[0,65,0,0,"aspd",5]]]],
  ["char_4162_cathy",5,3,0,2,2,1.5,80,20,[1,2144,456,353,0],[60,2544,526,403,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["CRA-X","闲暇时分",[100,20,20,0],[160,25,25,0],[200,30,30,0]]]],
  ["char_616_pithst",4,3,1,1,1,1.6,80,14,[1,855,354,88,15],[60,1062,416,98,15],[],[["RIT-X","盟约·辅助干员证章",[90,23,0,0],[110,28,0,0],[135,30,0,0]]]],
  ["char_4016_kazema",5,3,0,2,2,1.2,70,15,[1,1873,567,263,0],[60,2246,660,304,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",27],[6,"cost",-1]],[["PUM-X","旧物",[0,45,25,0],[0,55,35,0],[0,65,40,0]]]],
  ["char_4054_malist",5,3,1,1,1,1.3,80,23,[1,1064,268,100,20],[60,1315,307,115,20],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["FUN-Y","“新家园”",[60,20,0,0],[85,25,0,0],[100,30,0,0]]]],
  ["char_4245_alga",5,3,0,2,2,1.05,70,16,[1,1431,537,353,0],[60,1847,614,404,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["INS-X","来自昨天",[150,20,20,0],[175,28,28,0],[190,32,32,0]]]],
  ["char_488_buildr",5,3,0,2,2,1.05,70,13,[1,1550,364,298,0],[60,2047,432,344,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",24],[6,"cost",-1]],[["SOL-X","寻乡人的启明星",[180,0,32,0],[225,0,35,0],[260,0,37,0]]]],
  ["char_308_swire",5,3,0,2,2,1.05,70,16,[1,1378,551,346,0],[60,1778,629,396,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["INS-X","防身口红",[120,50,0,0],[145,65,0,0],[170,75,0,0]]]],
  ["char_4046_ebnhlz",6,4,1,1,1,3,70,25,[1,1359,1134,120,20],[60,1570,1310,130,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",52],[6,"cost",-1]],[["MSC-X","源石骰子收纳盒",[0,58,0,0,"aspd",3],[0,75,0,0,"aspd",4],[0,90,0,0,"aspd",5]],["MSC-Y","“乐理阐释者”",[80,88,0,0],[120,112,0,0],[175,135,0,0]],["MSC-Δ","朽坏传承",[0,76,0,4],[0,102,0,5],[0,124,0,5]]]],
  ["char_180_amgoat",6,4,1,1,1,1.6,70,21,[1,1359,535,109,20],[60,1614,608,118,20],[[2,"cost",-1],[4,"atk",27],[5,"cost",-1]],[["CCR-X","“错过的声音”",[130,40,0,0],[160,55,0,0],[180,65,0,0]],["CCR-Y","宠物大赛第一名",[180,25,0,0],[210,40,0,0],[230,50,0,0]]]],
  ["char_188_helage",6,4,0,1,1,1.2,70,26,[1,2868,632,283,0],[60,3502,718,317,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["SBL-X","藏锋",[230,55,0,0],[300,75,0,0],[350,90,0,0]],["SBL-Y","“热的雪”",[0,55,50,0],[0,75,55,0],[0,90,60,0]]]],
  ["char_4226_veen",6,4,1,1,1,3,80,27,[1,1215,1142,108,20],[60,1404,1320,117,20],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["MSC-Y","军械库",[80,85,0,0],[125,112,0,0],[190,120,0,0]]]],
  ["char_400_weedy",6,4,0,2,2,1.2,70,21,[1,1663,548,327,0],[60,1975,634,371,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"aspd",8],[5,"hp",140],[6,"cost",-1]],[["PUS-X","仿生海龙改型",[140,50,0,0],[180,64,0,0],[210,72,0,0]],["PUS-Y","新型仿生原型",[0,46,30,0],[0,60,36,0],[0,68,40,0]]]],
  ["char_4042_lumen",6,4,1,1,1,2.85,80,23,[1,1569,432,88,10],[60,1739,504,103,10],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["WAH-X","纯铜单筒望远镜",[120,30,0,0],[140,40,0,0],[160,45,0,0]],["WAH-Y","“幸运”",[0,30,20,0],[0,40,25,0],[0,45,28,0]]]],
  ["char_2026_yu",6,4,0,3,3,1.6,70,26,[1,2433,548,444,10],[60,3030,639,532,10],[[2,"cost",-1],[4,"hp",270],[6,"cost",-1]],[["PRP-X","人间百味",[200,55,0,0],[300,70,0,0],[400,85,0,0]]]],
  ["char_416_zumama",6,4,0,1,1,1.6,70,33,[1,3440,835,492,0],[60,4121,949,574,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",27],[6,"cost",-1]],[["HES-X","祖玛玛的工具箱",[0,80,70,0],[0,95,80,0],[0,105,85,0]],["HES-Y","“小小的丑东西”",[0,70,80,0],[0,80,95,0],[0,85,110,0]],["RA-α","森蚺特限证章",[280,80,0,0],[340,110,0,0],[380,130,0,0]]]],
  ["char_206_gnosis",6,4,1,1,1,1.6,70,13,[1,1587,377,116,25],[60,1884,429,127,25],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",33],[6,"cost",-1]],[["UMD-X","“誓言”",[105,15,15,0],[125,20,20,0],[145,25,30,0]],["UMD-Y","一号项目模型",[90,35,0,0],[110,45,0,0],[120,55,0,0]],["ISW-α","灵知特限证章",[80,35,0,0],[90,45,0,0],[100,60,0,0]]]],
  ["char_1023_ghost2",6,4,0,2,2,1.2,70,16,[1,2214,604,267,0],[60,2604,692,303,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",33],[6,"cost",-1]],[["PUM-X","“唱片”收藏箱",[200,50,0,0],[230,69,20,0],[250,83,30,0]],["PUM-Y","未竟之美",[200,25,40,0],[230,33,48,0],[250,40,55,0]],["ISW-α","归溟幽灵鲨特限证章",[240,40,0,0],[275,57,0,0],[300,70,0,0]]]],
  ["char_437_mizuki",6,4,0,0,0,3.5,70,21,[1,1336,692,302,30],[60,1616,807,338,30],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",32],[6,"cost",-1]],[["AMB-X","使者之约",[120,60,0,0],[180,75,0,0],[220,90,0,0]],["AMB-Y","深蓝之籽",[0,50,0,0,"aspd",5],[0,62,0,0,"aspd",6],[0,70,0,0,"aspd",7]],["ISW-α","水月特限证章",[140,85,0,0],[180,110,0,0],[240,125,0,0]]]],
  ["char_430_fartth",6,4,1,1,1,2.7,70,22,[1,1217,980,133,0],[60,1419,1123,153,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",40],[6,"cost",-1]],[["DEA-X","首战支援套组",[0,70,0,0,"aspd",5],[0,85,0,0,"aspd",6],[0,100,0,0,"aspd",7]],["DEA-Y","支持者来信",[80,80,0,0],[100,100,0,0],[120,120,0,0]]]],
  ["char_4064_mlynar",6,4,0,3,3,1.2,70,12,[1,3241,301,426,15],[60,3682,337,476,15],[[2,"cost",-1],[4,"atk",25],[6,"cost",-1]],[["LIB-X","“鞘中人”",[225,18,0,0,"aspd",5],[270,27,0,0,"aspd",6],[360,35,0,0,"aspd",7]]]],
  ["char_1034_jesca2",6,4,0,3,3,1.2,70,23,[1,2589,433,522,0],[60,3265,492,651,0],[[2,"cost",-1],[4,"atk",28],[6,"cost",-1]],[["SPT-X","“私家英雄”",[180,50,25,0],[220,57,31,0],[250,65,37,0]],["SPT-Y","未曾风化",[180,52,0,0],[260,69,0,0],[325,83,0,0]]]],
  ["char_4072_ironmn",6,4,0,2,2,1.5,70,19,[1,2042,492,354,0],[60,2493,559,398,0],[[2,"cost",-1],[3,"redeploy",-6],[4,"atk",25],[6,"cost",-1]],[["CRA-X","铁钳号·爬行者",[0,25,25,0,"aspd",5],[0,35,35,0,"aspd",5],[0,45,45,0,"aspd",5]],["CRA-Y","海布里印记",[260,0,45,0],[340,0,54,0],[400,0,60,0]]]],
  ["char_4065_judge",6,4,0,3,3,1.6,70,36,[1,2960,683,474,10],[60,3686,811,568,10],[[2,"cost",-1],[4,"atk",28],[6,"cost",-1]],[["UNY-X","通往未来的荆棘之路",[150,35,15,0],[230,43,26,0],[300,50,33,0]],["UNY-Y","“无罪”",[0,60,48,0],[0,75,60,0],[0,85,70,0]]]],
  ["char_113_cqbw",6,4,1,1,1,2.8,70,29,[1,1284,711,112,0],[60,1497,844,126,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",35],[6,"cost",-1]],[["ART-X","佣兵的行囊",[130,54,0,0],[180,68,0,0],[210,78,0,0]],["ART-Y","刺棱钝刃",[160,45,0,0],[180,65,0,0],[200,85,0,0]]]],
  ["char_4027_heyak",6,4,1,1,1,1.6,70,21,[1,1380,525,116,20],[60,1639,597,125,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",27],[6,"cost",-1]],[["CCR-X","“图书馆”",[120,40,0,0],[150,55,0,0],[175,65,0,0]],["CCR-Y","羽蛇的时间博物馆",[105,32,15,0],[125,40,20,0],[140,45,25,0]],["ISW-α","霍尔海雅特限证章",[100,55,0,0],[120,70,0,0],[130,80,0,0]]]],
  ["char_264_f12yin",6,4,0,1,1,0.78,70,11,[1,2250,475,299,0],[60,2578,549,337,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",24],[6,"cost",-1]],[["FGT-X","“夜深人静”",[150,45,0,0],[200,60,0,0],[250,75,0,0]],["FGT-Y","“自由的代价”",[160,35,15,0],[175,50,20,0],[200,60,20,0]]]],
  ["char_1031_slent2",6,4,1,1,1,1.6,80,15,[1,1445,387,147,25],[60,1765,440,172,25],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["BLS-X","难得清醒",[100,45,0,0],[130,60,0,0],[150,70,0,0]],["BLS-Y","可控动量",[150,40,0,0],[170,50,0,0],[200,62,0,0]]]],
  ["char_4088_hodrer",6,4,0,2,2,2.5,70,24,[1,4670,1323,0,0],[60,5544,1491,0,0],[[2,"cost",-1],[3,"hp",250],[4,"atk",45],[6,"cost",-1]],[["CRU-X","新的生活",[290,92,0,0],[380,112,0,0],[450,130,0,0]],["CRU-Y","笔迹",[300,110,0,0],[350,140,0,0],[400,160,0,0]]]],
  ["char_179_cgbird",6,4,1,1,1,2.85,70,18,[1,1346,280,140,5],[60,1584,326,159,5],[[2,"cost",-1],[3,"redeploy",-4],[4,"res",10],[6,"cost",-1]],[["RIN-X","“封闭的希望”",[0,40,0,5],[0,55,0,5],[0,65,0,5]],["RIN-Y","“莺歌”",[160,0,0,0,"aspd",5],[195,0,0,0,"aspd",6],[220,0,0,0,"aspd",7]]]],
  ["char_4082_qiubai",6,4,0,2,2,1.3,70,20,[1,1959,581,333,10],[60,2304,672,379,10],[[2,"cost",-1],[4,"atk",26],[6,"cost",-1]],[["LOR-X","雪浸过的斗笠",[0,35,20,0,"aspd",5],[0,48,35,0,"aspd",6],[0,55,45,0,"aspd",7]],["LOR-Y","欲雪时",[190,30,0,0,"aspd",5],[240,40,0,0,"aspd",6],[280,50,0,0,"aspd",7]]]],
  ["char_472_pasngr",6,4,1,1,1,2.3,70,33,[1,1215,571,116,20],[60,1442,649,125,20],[[2,"cost",-1],[4,"atk",32],[5,"cost",-1]],[["CHA-X","电磁调节器",[0,65,0,0,"aspd",5],[0,80,0,0,"aspd",5],[0,90,0,0,"aspd",5]],["CHA-Y","王权金币",[20,70,0,0],[40,85,0,0],[60,100,0,0]],["RA-α","异客特限证章",[100,70,0,0],[130,80,0,0],[150,90,0,0]]]],
  ["char_291_aglina",6,4,1,1,1,1.9,70,16,[1,1108,449,100,25],[60,1292,511,113,25],[[2,"cost",-1],[4,"atk",25],[5,"cost",-1]],[["DEC-X","实验用反重力模块",[60,10,0,0,"aspd",4],[80,15,0,0,"aspd",5],[100,20,0,0,"aspd",6]],["DEC-Y","重力校准模块",[90,35,0,0],[110,45,0,0],[120,50,0,0]],["ISW-α","安洁莉娜特限证章",[0,35,0,0,"aspd",5],[0,51,0,0,"aspd",6],[0,65,0,0,"aspd",7]]]],
  ["char_171_bldsk",5,4,1,1,1,2.85,70,19,[1,1368,404,100,0],[60,1482,479,119,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",27],[5,"redeploy",-6],[6,"cost",-1]],[["PHY-X","应急储备",[40,30,0,0],[65,40,0,0],[80,47,0,0]]]],
  ["char_341_sntlla",5,4,1,1,1,2.9,70,33,[1,1279,646,103,20],[60,1549,739,118,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",32],[6,"cost",-1]],[["SPC-Y","“冰焰”",[80,40,0,0,"cost",-8],[125,60,0,0,"cost",-8],[155,70,0,0,"cost",-8]]]],
  ["char_1016_agoat2",6,5,1,1,1,2.85,70,16,[1,1237,339,87,10],[60,1371,395,102,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",23],[6,"cost",-1]],[["WDM-X","想要留住的声音",[110,25,0,0],[125,36,0,0],[140,44,0,0]],["WDM-Y","想要留下的生命",[0,35,0,0],[0,48,0,0],[0,60,0,0]]]],
  ["char_1051_headb2",6,5,0,2,2,1.8,70,20,[1,2301,1060,346,0],[60,2731,1194,387,0],[[2,"cost",-1],[4,"atk",40],[6,"cost",-1]],[["HAM-X","迟到的勋章",[250,63,21,0],[320,75,26,0],[380,83,30,0]]]],
  ["char_4009_irene",6,5,0,2,2,1.3,70,23,[1,2201,484,282,0],[60,2688,575,326,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",23],[6,"cost",-1]],[["SWO-X","审判官口粮",[0,50,0,0,"aspd",5],[0,65,0,0,"aspd",6],[0,80,0,0,"aspd",7]],["SWO-Y","厚重的经卷",[0,50,35,0],[0,59,44,0],[0,65,50,0]],["ISW-α","艾丽妮特限证章",[240,40,0,0],[260,50,0,0],[300,65,0,0]]]],
  ["char_293_thorns",6,5,0,2,2,1.3,70,20,[1,2063,575,333,10],[60,2427,665,379,10],[[2,"cost",-1],[4,"atk",26],[6,"cost",-1]],[["LOR-X","“盐与沙”",[160,39,0,0,"aspd",5],[215,48,0,0,"aspd",6],[260,55,0,0,"aspd",7]],["LOR-Δ","沙蚀",[80,60,0,0,"aspd",5],[120,69,0,0,"aspd",6],[150,75,0,0,"aspd",7]]]],
  ["char_2025_shu",6,5,0,3,3,1.2,70,22,[1,2313,392,493,10],[60,2910,450,565,10],[[2,"cost",-1],[3,"hp",200],[4,"atk",25],[6,"cost",-1]],[["GUA-X","“钦天司时”",[160,30,30,0],[210,40,40,0],[270,50,50,0]],["GUA-Y","好时节",[190,25,40,0],[240,33,48,0],[300,40,55,0]]]],
  ["char_4058_pepe",6,5,0,2,2,1.8,70,20,[1,2223,1083,328,0],[60,2639,1220,367,0],[[2,"cost",-1],[4,"atk",35],[6,"cost",-1]],[["HAM-X","晴雨",[200,87,0,0],[250,102,0,0],[300,113,0,0]],["RA-α","佩佩特限证章",[250,50,80,0],[312,67,115,0],[350,85,135,0]]]],
  ["char_1046_sbell2",6,5,1,1,1,2,70,24,[1,1687,718,233,15],[60,1933,796,254,15],[[2,"cost",-1],[4,"atk",34],[6,"cost",-1]],[["PLX-Y","千分之一的心",[0,50,20,0],[0,62,30,0],[0,75,38,0]]]],
  ["char_1045_svash2",6,5,0,2,2,1.2,70,13,[1,1552,507,317,15],[60,1994,581,370,15],[[2,"cost",-1],[3,"def",25],[4,"hp",180],[6,"cost",-1]],[["CSR-X","邀约",[190,40,0,0],[210,50,0,0],[230,65,0,0]]]],
  ["char_474_glady",6,5,0,2,2,1.8,80,16,[1,1754,640,281,0],[60,2122,747,314,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["HOK-X","执政官手镜",[110,45,0,0],[170,59,0,0],[210,70,0,0]],["HOK-Y","淡金坠饰",[0,50,30,0],[0,63,40,0],[0,74,45,0]]]],
  ["char_4145_ulpia",6,5,0,2,2,2.5,70,24,[1,4697,1317,0,0],[60,5575,1484,0,0],[[2,"cost",-1],[3,"hp",250],[4,"atk",45],[6,"cost",-1]],[["CRU-X","乌尔比安的衣橱",[330,84,0,0],[430,107,0,0],[510,120,0,0]],["CRU-Y","“前路”",[360,100,0,0],[410,130,0,0],[460,150,0,0]]]],
  ["char_4098_vvana",6,5,0,1,1,1.25,70,21,[1,2219,523,371,15],[60,2684,605,421,15],[[2,"cost",-1],[4,"atk",28],[6,"cost",-1]],[["AFT-Δ","目不能及之处",[240,30,0,0],[340,48,0,0],[420,60,0,0]],["AFT-Y","“最后一行”",[240,30,30,0],[280,38,38,0],[300,45,45,0]]]],
  ["char_358_lisa",6,5,1,1,1,1.9,70,16,[1,1184,432,107,25],[60,1380,491,121,25],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["DEC-X","怀中御守",[100,0,0,0,"aspd",4],[140,0,0,0,"aspd",5],[180,0,0,0,"aspd",6]],["DEC-Y","孩子们",[90,38,0,0],[110,43,0,0],[120,46,0,0]]]],
  ["char_4037_demetr",6,5,0,1,1,0.78,70,11,[1,2152,490,298,0],[60,2466,566,336,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",24],[6,"cost",-1]],[["FGT-Y","实用的工具",[140,50,0,0],[180,65,0,0],[230,80,0,0]]]],
  ["char_1019_siege2",6,5,0,1,1,1.25,70,21,[1,2200,546,348,15],[60,2661,632,396,15],[[2,"cost",-1],[4,"atk",28],[6,"cost",-1]],[["AFT-X","城主的冒险",[260,28,0,0],[360,45,0,0],[440,56,0,0]],["AFT-Y","秩序圣“球”",[0,50,25,0],[0,65,38,0],[0,75,43,0]]]],
  ["char_391_rosmon",6,5,1,1,1,2.1,70,25,[1,1477,584,200,15],[60,1787,653,230,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",32],[6,"cost",-1]],[["BOM-X","“记事”",[175,55,0,0],[250,65,0,0],[275,75,0,0]],["ISW-α","迷迭香特限证章",[0,45,0,0,"aspd",5],[0,70,0,0,"aspd",6],[0,90,0,0,"aspd",7]]]],
  ["char_4010_etlchi",6,5,0,2,2,1.3,70,23,[1,2038,581,388,0],[60,2397,660,430,0],[[2,"cost",-1],[4,"atk",30],[6,"cost",-1]],[["REA-X","易枯萎的航船",[0,50,20,0],[0,60,38,0],[0,70,50,0]],["REA-Y","玫瑰色故事集",[220,62,0,0,"aspd",5],[270,70,0,0,"aspd",6],[300,75,0,0,"aspd",7]]]],
  ["char_202_demkni",6,5,0,3,3,1.2,70,22,[1,2268,388,487,10],[60,2853,452,559,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",27],[6,"cost",-1]],[["GUA-X","闲置的拳击手套",[150,50,0,0],[250,60,0,0],[350,70,0,0]],["GUA-Y","科技新星",[160,35,35,0],[210,43,43,0],[270,50,50,0]]]],
  ["char_1047_halo2",6,5,1,1,1,1.9,80,18,[1,1136,442,105,25],[60,1324,502,118,25],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["DEC-Y","探索者的收藏",[85,35,0,0],[105,45,0,0],[115,50,0,0]],["DEC-X","远方问候",[120,0,15,0,"aspd",5],[150,0,20,0,"aspd",6],[180,0,25,0,"aspd",7]]]],
  ["char_322_lmlee",6,5,0,1,1,1,25,9,[1,1917,654,395,0],[60,2255,743,441,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",30],[6,"cost",-1]],[["MER-X","“无问吉凶”",[200,55,0,0],[260,67,0,0],[300,74,0,0]],["MER-Y","“但思善恶”",[0,57,35,0],[0,69,43,0],[0,76,50,0]]]],
  ["char_4179_monstr",6,5,1,1,1,2.85,70,18,[1,1492,422,176,0],[60,1653,492,206,0],[[2,"cost",-1],[4,"atk",25],[5,"cost",-1]],[["XAH-X","记忆存档",[0,40,30,0],[0,55,35,0],[0,65,40,0]]]],
  ["char_4228_closur",6,5,1,1,1,1,70,15,[1,1444,393,110,0],[60,1655,451,124,0],[[2,"cost",-1],[4,"atk",25],[5,"aspd",8],[6,"cost",-1]],[["TAC-X","给自己的小奖杯",[150,20,15,0],[170,25,20,0],[180,30,25,0]]]],
  ["char_618_acrbot",6,5,0,3,3,1.6,80,38,[1,3249,691,504,10],[60,4046,821,604,10],[],[["UNY-X","“暴躁铁皮”证章",[160,30,15,0],[240,37,27,0],[320,45,35,0]]]],
  ["char_4055_bgsnow",6,5,1,1,1,1.6,70,20,[1,1369,674,140,0],[60,1656,808,175,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",30],[6,"cost",-1]],[["ARC-X","仪式感",[0,80,10,0],[0,100,13,0],[0,120,16,0]],["ARC-Y","打字机色带",[130,55,0,0],[150,65,0,0],[170,75,0,0]]]],
  ["char_420_flamtl",6,5,0,2,2,1.05,70,14,[1,1560,431,313,0],[60,1943,494,365,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["SOL-X","她们的未来",[0,44,30,0],[0,58,40,0],[0,70,48,0]],["SOL-Y","红松的起点",[175,35,0,0],[240,40,0,0],[300,45,0,0]]]],
  ["char_4244_tocka",6,5,1,1,1,2.1,70,17,[1,1315,664,198,10],[60,1562,755,216,10],[[2,"cost",-1],[4,"atk",40],[6,"cost",-1]],[]],
  ["char_1037_amiya3",5,5,1,1,1,1.6,70,17,[1,1217,425,84,20],[60,1366,505,100,20],[[2,"hp",200],[3,"cost",-1],[4,"atk",22],[5,"cost",-1],[6,"res",8]],[["INC-X","带有灼痕的裙子",[100,25,0,0],[130,35,0,0],[150,40,0,0]]]],
  ["char_1039_thorn2",6,6,1,1,1,1.5,70,18,[1,926,405,89,30],[60,1090,469,100,30],[[2,"cost",-1],[3,"redeploy",-4],[4,"res",12],[6,"cost",-1]],[["ALC-X","三面的金币",[80,30,0,0],[100,40,0,0],[120,50,0,0]],["ALC-Y","“边界感”",[0,45,10,0],[0,55,13,0],[0,65,16,0]]]],
  ["char_1040_blaze2",6,6,1,1,1,1.6,70,21,[1,1206,556,108,15],[60,1472,626,123,15],[[2,"cost",-1],[4,"atk",31],[6,"cost",-1]],[["PRI-X","热切的期盼",[0,52,10,0],[0,66,20,0],[0,82,25,0]],["PRI-Y","沟通小助手",[80,58,0,0],[105,72,0,0],[120,87,0,0]]]],
  ["char_1012_skadi2",6,6,1,1,1,1.3,70,8,[1,1202,305,186,0],[60,1468,347,217,0],[[2,"cost",-1],[3,"redeploy",-6],[4,"atk",27],[6,"cost",-1]],[["BAR-X","蜕化的残迹",[84,26,12,0],[110,32,15,0],[130,35,17,0]],["BAR-Y","新生代",[0,22,22,0],[0,27,29,0],[0,30,33,0]]]],
  ["char_4231_clemnt",6,6,0,2,2,1.2,70,23,[1,2040,763,315,10],[60,2491,867,352,10],[[2,"cost",-1],[4,"atk",35],[6,"cost",-1]],[]],
  ["char_1014_nearl2",6,6,0,1,1,1.5,70,19,[1,2698,883,247,0],[60,3263,1003,279,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",35],[6,"cost",-1]],[["DRE-X","耀阳锋刃",[230,70,0,0],[290,95,0,0],[330,105,0,0]],["DRE-Y","“骑士家族”",[0,65,30,0],[0,79,38,0],[0,90,45,0]]]],
  ["char_1038_whitw2",6,6,1,1,1,1.3,70,22,[1,1142,287,98,20],[60,1381,323,111,20],[[2,"cost",-1],[4,"atk",25],[5,"cost",-1]],[["FUN-X","狼时",[95,20,0,0],[130,29,0,0],[160,33,0,0]]]],
  ["char_1042_phatm2",6,6,1,1,1,1.6,70,16,[1,936,411,89,15],[60,1111,463,99,15],[[2,"cost",-1],[4,"atk",23],[6,"cost",-1]],[["RIT-X","酒神之心",[125,30,0,0],[165,37,0,0],[200,42,0,0]]]],
  ["char_4133_logos",6,6,1,1,1,1.6,70,21,[1,1297,556,106,20],[60,1540,632,115,20],[[2,"cost",-1],[4,"atk",27],[6,"cost",-1]],[["CCR-Y","《语义范式百科》",[0,35,0,5],[0,50,0,5],[0,60,0,5]],["CCR-Δ","来自河谷的笔盒",[100,36,0,0],[140,54,0,0],[170,67,0,0]]]],
  ["char_4204_mantra",6,6,1,1,1,1.6,70,21,[1,1071,583,107,15],[60,1308,657,122,15],[[2,"cost",-1],[3,"redeploy",-6],[4,"atk",31],[6,"cost",-1]],[["PRI-X","中枢神经探测模块",[90,43,0,0],[125,69,0,0],[145,87,0,0]]]],
  ["char_4146_nymph",6,6,1,1,1,1.6,70,21,[1,1237,550,107,15],[60,1511,620,122,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",27],[6,"cost",-1]],[["PRI-X","心声",[100,50,0,0],[125,65,0,0],[150,80,0,0]],["PRI-Y","烦恼问诊匣",[120,50,0,0],[150,60,0,0],[170,75,0,0]]]],
  ["char_4202_haruka",6,6,1,1,1,1.6,70,13,[1,1415,398,142,25],[60,1728,452,166,25],[[2,"cost",-1],[3,"redeploy",-6],[4,"atk",25],[6,"cost",-1]],[["BLS-Y","迟来的纪念",[130,30,0,0],[175,40,0,0],[210,52,0,0]]]],
  ["char_4134_cetsyr",6,6,1,1,1,1.3,80,10,[1,1221,306,188,0],[60,1491,348,220,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["BAR-X","故事的结局",[180,20,0,0],[238,24,0,0],[280,27,0,0]]]],
  ["char_350_surtr",6,6,0,1,1,1.25,70,21,[1,2216,544,343,15],[60,2680,629,390,15],[[2,"cost",-1],[4,"atk",28],[6,"cost",-1]],[["AFT-X","萨米的不灭心脏碎片",[0,30,0,5],[0,48,0,5],[0,60,0,5]],["AFT-Y","旅游必需品",[0,45,42,0],[0,55,56,0],[0,60,65,0]]]],
  ["char_4116_blkkgt",6,6,0,2,2,1.3,70,23,[1,2168,495,274,0],[60,2647,588,317,0],[[2,"cost",-1],[4,"atk",23],[6,"cost",-1]],[["SWO-X","“过往的注脚”",[80,35,35,0],[100,44,44,0],[120,50,50,0]],["SWO-Y","新合同",[100,50,0,0],[130,67,0,0],[150,80,0,0]]]],
  ["char_4230_mcnist",6,6,0,3,3,1.2,70,23,[1,2614,425,514,0],[60,3288,483,641,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",28],[6,"cost",-1]],[["SO-α","机械师特勤证章",[0,60,40,0],[0,80,60,0],[0,100,80,0]]]],
  ["char_4247_oxi",6,6,0,2,2,1.2,70,23,[1,2415,743,361,10],[60,2743,831,403,10],[[2,"cost",-1],[4,"atk",35],[6,"cost",-1]],[]],
  ["char_2015_dusk",6,6,1,1,1,2.9,70,34,[1,1404,771,106,20],[60,1667,868,120,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",34],[6,"cost",-1]],[["SPC-X","无题长卷",[120,55,0,0],[165,68,0,0],[190,80,0,0]],["SPC-Y","“终夜无寐”",[0,51,0,0,"aspd",5,"cost",-8],[0,68,0,0,"aspd",6,"cost",-8],[0,82,0,0,"aspd",7,"cost",-8]],["ISW-α","夕特限证章",[0,48,0,0,"aspd",5],[0,62,0,0,"aspd",8],[0,74,0,0,"aspd",10]]]],
  ["char_4193_lemuen",6,6,1,1,1,2.7,70,22,[1,1158,984,143,0],[60,1350,1128,164,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",46],[6,"cost",-1]],[["DEA-Y","“弹匣与花窗”",[80,80,0,0],[100,100,0,0],[120,120,0,0]],["DEA-X","胜算",[0,80,15,0],[0,100,18,0],[0,120,20,0]]]],
  ["char_249_mlyss",6,6,1,1,1,1,70,15,[1,1486,407,98,0],[60,1703,467,111,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["TAC-X","梳妆流形",[160,15,20,0],[180,20,25,0],[190,25,30,0]],["TAC-Y","落叶四季",[142,21,17,0],[155,25,22,0],[170,28,28,0]],["TAC-Δ","“缪尔赛思和朋友们”",[50,56,0,0],[65,76,0,0],[70,90,0,0]]]],
  ["char_485_pallas",6,6,0,2,2,1.05,70,17,[1,1413,577,382,0],[60,1778,650,430,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["INS-X","“故乡的山岩”",[150,55,0,0],[180,73,0,0],[210,83,0,0]],["INS-Y","“赫里亚之辉”",[0,40,0,0,"aspd",3],[0,50,0,0,"aspd",4],[0,60,0,0,"aspd",5]]]],
  ["diy.char_103_angel",6,5,1,1,1,1,70,14,[1,1338,437,136,0],[60,1560,505,153,0],[[2,"cost",-1],[4,"atk",27],[5,"cost",-1]],[["MAR-X","能天使的杰作",[110,27,0,0],[160,35,0,0],[190,41,0,0]],["MAR-Y","欢迎光临，企鹅物流",[0,26,26,0],[0,37,37,0],[0,43,43,0]]]],
  ["diy.char_456_ash",6,5,1,1,1,1,70,14,[1,1351,432,143,0],[60,1575,500,160,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",27],[6,"cost",-1]],[["MAR-X","刺针式合金爆破弹",[90,14,12,0],[140,19,16,0],[170,22,19,0]],["MAR-Y","破墙榴弹战术收纳包",[100,25,0,0],[160,33,0,0],[200,40,0,0]]]],
  ["diy.char_340_shwaz",6,5,1,1,1,1.6,70,20,[1,1393,646,164,0],[60,1685,775,204,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",30],[5,"cost",-1]],[["ARC-X","定制弩配件套装",[130,55,0,0],[150,65,0,0],[170,75,0,0]],["ARC-Y","老剃刀",[0,80,10,0],[0,100,13,0],[0,120,16,0]]]],
  ["diy.char_1048_orchd2",6,5,1,1,1,1.6,70,20,[1,1358,648,168,0],[60,1643,777,210,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",30],[6,"cost",-1]],[["ARC-X","梓兰特制箭靶",[0,80,10,0],[0,100,13,0],[0,120,16,0]]]],
  ["diy.char_300_phenxi",6,5,1,1,1,2.8,70,29,[1,1540,671,132,0],[60,1796,797,148,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",35],[6,"cost",-1]],[["ART-X","漫长的旅途",[0,60,17,0],[0,75,26,0],[0,85,32,0]],["ART-Y","“律外”特种弹药配给组",[0,48,26,0],[0,60,36,0],[0,70,43,0]],["ISW-α","菲亚梅塔特限证章",[85,65,0,0],[100,80,0,0],[115,90,0,0]]]],
  ["diy.char_197_poca",6,5,1,1,1,2.4,70,24,[1,1351,856,100,0],[60,1619,973,115,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",34],[6,"cost",-1]],[["SIE-X","攻城器械训练装置",[0,60,30,0],[0,78,40,0],[0,90,45,0]],["SIE-Y","“心”",[0,70,20,0],[0,90,25,0],[0,100,30,0]]]],
  ["diy.char_2012_typhon",6,5,1,1,1,2.4,70,24,[1,1310,867,92,0],[60,1570,985,106,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",34],[6,"cost",-1]],[["SIE-X","自然的包容",[120,60,0,0],[180,78,0,0],[210,90,0,0]],["SIE-Y","冰原的影子",[0,70,0,0,"aspd",5],[0,84,0,0,"aspd",6],[0,94,0,0,"aspd",7]],["ISW-α","提丰特限证章",[100,70,0,0],[130,81,0,0],[150,90,0,0]]]],
  ["diy.char_1035_wisdel",6,5,1,1,1,2.1,70,25,[1,1434,583,209,15],[60,1735,652,240,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",32],[6,"cost",-1]],[["BOM-X","“祖宗发射器”",[0,45,0,0,"aspd",5],[0,55,0,0,"aspd",6],[0,65,0,0,"aspd",7]]]],
  ["diy.char_1013_chen2",6,5,1,1,1,2.3,70,32,[1,1875,649,182,0],[60,2290,731,196,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",33],[6,"cost",-1]],[["RPR-X","沙滩战斗套装",[0,30,37,0],[0,45,42,0],[0,60,45,0]],["RPR-Y","假期的最后一天",[135,55,0,0,"cost",-8],[165,80,0,0,"cost",-8],[180,100,0,0,"cost",-8]]]],
  ["diy.char_4117_ray",6,5,1,1,1,1.6,70,21,[1,1507,900,180,0],[60,1789,1014,212,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",37],[6,"cost",-1]],[["HUN-X","《跳舞的月光》",[150,50,15,0],[180,65,20,0],[200,70,25,0]],["HUN-Y","证明什么？",[100,60,0,0,"aspd",5],[160,65,0,0,"aspd",6],[200,75,0,0,"aspd",7]]]],
  ["diy.char_4138_narant",6,5,1,1,1,1,70,16,[1,2000,546,144,0],[60,2331,632,161,0],[[2,"cost",-1],[4,"atk",27],[6,"cost",-1]],[["LPS-X","“吹尽狂沙”",[0,25,25,0],[0,35,35,0],[0,45,45,0]],["LPS-Y","“致我们的老大”",[210,20,0,0],[260,32,0,0],[300,40,0,0]]]],
  ["diy.char_112_siege",6,5,0,2,2,1.05,70,14,[1,1643,422,307,0],[60,2046,484,358,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["SOL-X","“糖果盒”",[0,60,40,0],[0,68,46,0],[0,75,50,0]],["SOL-Y","“初诺”",[200,65,0,0],[240,74,0,0],[260,82,0,0]]]],
  ["diy.char_222_bpipe",6,5,0,1,1,1,70,13,[1,1738,492,313,0],[60,2233,554,359,0],[[2,"cost",-1],[4,"atk",25],[6,"cost",-1]],[["CHG-X","破城矛弹夹",[150,50,0,0],[165,64,0,0],[180,73,0,0]],["CHG-Y","“棍棒与口袋”",[0,65,13,0],[0,75,17,0],[0,85,20,0]]]],
  ["diy.char_362_saga",6,5,0,2,2,1.05,70,14,[1,1609,434,297,0],[60,2004,498,347,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["SOL-X","何处寻驮？",[0,50,28,0],[0,62,38,0],[0,70,44,0]],["SOL-Y","身向云泥",[75,45,15,0],[105,50,18,0],[125,55,20,0]]]],
  ["diy.char_479_sleach",6,5,0,1,1,1.3,70,12,[1,1339,458,311,0],[60,1668,516,348,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["BEA-X","牧人的歌",[150,48,0,0],[180,55,0,0],[200,68,0,0]],["BEA-Y","“友谊万岁”",[150,0,45,0],[180,0,60,0],[200,0,70,0]]]],
  ["diy.char_4087_ines",6,5,0,1,1,1,35,11,[1,1760,482,241,0],[60,1999,553,268,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"aspd",8],[6,"cost",-1]],[["AGE-Y","角部“护理”套组",[150,20,0,0],[200,30,0,0],[300,35,0,0]]]],
  ["diy.char_134_ifrit",6,5,1,1,1,2.9,70,34,[1,1276,722,109,20],[60,1544,820,123,20],[[2,"cost",-1],[4,"atk",35],[5,"cost",-1]],[["BLA-X","“同熔”",[0,50,0,0,"aspd",5],[0,64,0,0,"aspd",6],[0,72,0,0,"aspd",7]],["BLA-Δ","“热成形记忆”",[120,45,0,0],[165,60,0,0],[200,70,0,0]]]],
  ["diy.char_4229_aphris",6,5,1,1,1,2.9,70,34,[1,1261,727,107,20],[60,1526,826,121,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",35],[5,"cost",-1]],[["BLA-Y","第三相态",[120,45,0,0,"cost",-8],[165,60,0,0,"cost",-8],[200,70,0,0,"cost",-8]]]],
  ["diy.char_213_mostma",6,5,1,1,1,2.9,70,34,[1,1428,700,110,20],[60,1695,789,125,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",34],[6,"cost",-1]],[["SPC-X","资深万国信使定制斗篷",[120,55,0,0],[165,68,0,0],[190,80,0,0]],["SPC-Y","锁与匙之家",[0,51,0,0,"aspd",5,"cost",-8],[0,68,0,0,"aspd",6,"cost",-8],[0,82,0,0,"aspd",7,"cost",-8]]]],
  ["diy.char_2013_cerber",6,5,1,1,1,1.6,70,21,[1,1220,553,114,20],[60,1449,629,123,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",27],[6,"cost",-1]],[["CCR-X","“很干的面包”",[130,40,0,0],[160,55,0,0],[180,65,0,0]],["CCR-Y","“我打的刀”",[80,40,17,0],[105,49,21,0],[120,56,23,0]]]],
  ["diy.char_4141_marcil",6,5,1,1,1,2.9,70,34,[1,1407,767,109,20],[60,1671,864,123,20],[[2,"cost",-1],[4,"atk",34],[5,"redeploy",-6],[6,"cost",-1]],[["SPC-Y","才女的藏书",[0,51,0,0,"aspd",5,"cost",-8],[0,68,0,0,"aspd",6,"cost",-8],[0,82,0,0,"aspd",7,"cost",-8]]]],
  ["diy.char_4080_lin",6,5,1,1,1,2,70,24,[1,1679,730,212,15],[60,1924,809,232,15],[[2,"cost",-1],[4,"atk",34],[6,"cost",-1]],[["PLX-X","“七窍玲珑”",[0,62,45,0],[0,70,50,0],[0,77,53,0]],["PLX-Y","“情与义”",[0,50,20,0],[0,62,30,0],[0,73,40,0]]]],
  ["diy.char_377_gdglow",6,5,1,1,1,1.3,70,22,[1,1124,278,105,20],[60,1360,313,118,20],[[2,"cost",-1],[4,"atk",25],[5,"cost",-1]],[["FUN-X","“辛劳之翼”",[90,22,0,0],[110,32,0,0],[125,38,0,0]],["FUN-Y","梦想终将实现",[0,30,0,0,"aspd",5],[0,40,0,0,"aspd",6],[0,45,0,0,"aspd",7]]]],
  ["diy.char_450_necras",6,5,1,1,1,1.6,70,21,[1,1443,531,110,20],[60,1762,599,125,20],[[2,"cost",-1],[4,"atk",27],[5,"redeploy",-6],[6,"cost",-1]],[["SOC-X","未处理的遗产",[120,35,0,0],[160,45,0,0],[200,55,0,0]]]],
  ["diy.char_4152_morphs",6,5,1,1,1,1.6,70,21,[1,1299,567,114,20],[60,1586,639,130,20],[[2,"cost",-1],[4,"atk",27],[6,"cost",-1]],[["SOC-X","低语时光",[100,40,0,0],[140,50,0,0],[180,60,0,0]]]],
  ["diy.char_248_mgllan",6,5,1,1,1,1.6,70,12,[1,871,403,116,20],[60,1025,447,132,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",23],[6,"cost",-1]],[["SUM-X","专业无人机操作模块",[100,30,0,0],[130,40,0,0],[150,50,0,0]],["SUM-Y","教学用龙腾无人机",[0,25,25,0],[0,34,34,0],[0,40,40,0]]]],
  ["diy.char_4195_radian",6,5,1,1,1,1.6,70,12,[1,844,400,118,20],[60,993,444,135,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",24],[6,"cost",-1]],[["SO-α","电弧特勤证章",[125,27,0,0],[145,36,0,0],[165,43,0,0]],["SO-β","新起点",[0,41,0,0],[0,54,0,0],[0,65,0,0]]]],
  ["diy.char_2023_ling",6,5,1,1,1,1.6,70,12,[1,852,406,114,20],[60,1002,450,130,20],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",24],[6,"cost",-1]],[["SUM-Y","诗短梦长",[100,30,0,0],[130,40,0,0],[150,50,0,0]]]],
  ["diy.char_4212_nasti",6,5,0,2,2,1.5,70,19,[1,1938,509,375,0],[60,2367,579,422,0],[[2,"cost",-1],[3,"redeploy",-6],[4,"atk",25],[6,"cost",-1]],[["CRA-X","工程师们",[78,26,25,0],[102,32,35,0],[145,40,45,0]]]],
  ["diy.char_245_cello",6,5,1,1,1,1.6,70,16,[1,936,407,93,15],[60,1112,459,104,15],[[2,"cost",-1],[3,"redeploy",-6],[4,"atk",23],[6,"cost",-1]],[["RIT-X","强弱法",[135,28,0,0],[175,35,0,0],[210,40,0,0]],["RIT-Y","音乐家的旅程",[190,20,0,0],[210,30,0,0],[240,35,0,0]]]],
  ["diy.char_250_phatom",6,5,0,1,1,0.93,18,10,[1,1283,435,270,0],[60,1523,517,304,0],[[2,"cost",-1],[3,"atk",22],[4,"redeploy",-2],[5,"hp",130],[6,"cost",-1]],[["EXE-X","克里斯汀小姐的毛毡",[100,50,0,0],[125,62,0,0],[140,73,0,0]],["EXE-Y","“如影随形”",[0,40,24,0],[0,60,28,0],[0,75,30,0]],["ISW-α","傀影特限证章",[0,37,0,0,"aspd",5],[0,55,0,0,"aspd",6],[0,71,0,0,"aspd",7]]]],
  ["diy.char_1028_texas2",6,5,0,1,1,0.93,18,10,[1,1246,443,268,0],[60,1479,527,302,0],[[2,"cost",-1],[3,"atk",22],[4,"redeploy",-2],[6,"cost",-1]],[["EXE-Y","蓝莓与黑巧",[140,40,0,0],[160,53,0,0],[180,65,0,0]],["EXE-X","“新车和新生活”",[130,46,0,0],[150,62,0,0],[160,69,0,0]]]],
  ["diy.char_1029_yato2",6,5,0,1,1,0.93,18,10,[1,1270,440,267,0],[60,1508,523,301,0],[[2,"cost",-1],[3,"atk",22],[4,"redeploy",-2],[6,"cost",-1]],[["EXE-X","训练用木桩",[96,36,20,0],[112,43,25,0],[123,48,28,0]],["EXE-Y","罗德岛制式双刀",[135,23,0,0],[170,39,0,0],[200,50,0,0]]]],
  ["diy.char_1502_crosly",6,5,0,1,1,0.93,22,12,[1,1322,425,273,0],[60,1569,505,307,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"cost",-1],[6,"cost",-1]],[["EXE-X","弑君刃",[90,34,23,0],[112,40,27,0],[130,45,30,0]],["EXE-Y","木炭画",[84,63,0,0],[109,74,0,0],[135,88,0,0]]]],
  ["diy.char_1033_swire2",6,5,0,1,1,1,25,9,[1,1864,672,388,0],[60,2193,763,434,0],[[2,"cost",-1],[4,"atk",30],[6,"cost",-1]],[["MER-X","“金币辉煌”",[130,25,35,0],[180,35,43,0],[200,40,50,0]],["MER-Y","诗怀雅的龙门美食指南",[0,57,44,0],[0,71,53,0],[0,81,60,0]],["ISW-α","琳琅诗怀雅特限证章",[160,45,0,0],[260,65,0,0],[320,80,0,0]]]],
  ["diy.char_225_haak",6,5,1,1,1,1.3,70,13,[1,1627,583,121,10],[60,1897,663,142,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"hp",150],[6,"cost",-1]],[["GEE-X","什锦果味医用箱",[135,37,0,0],[190,47,0,0],[240,57,0,0]],["GEE-Y","毒医残章",[0,43,0,0,"aspd",3],[0,60,0,0,"aspd",4],[0,75,0,0,"aspd",5]]]],
  ["diy.char_1041_angel2",6,5,1,1,1,1.3,70,13,[1,1720,587,120,10],[60,2005,667,140,10],[[2,"cost",-1],[4,"atk",30],[6,"cost",-1]],[["GEE-X","新朋友圣城生活套组",[100,50,0,0],[160,58,0,0],[210,65,0,0]]]],
  ["diy.char_4132_ascln",6,5,0,0,0,3.5,70,21,[1,1233,763,283,30],[60,1492,890,316,30],[[2,"cost",-1],[3,"redeploy",-4],[4,"hp",160],[6,"cost",-1]],[["AMB-X","“无形，无情”",[180,15,0,0],[230,33,0,0],[270,53,0,0]],["AMB-Y","“阿斯卡纶的眼睛”",[0,55,25,0],[0,70,45,0],[0,80,60,0]]]],
  ["diy.char_4246_dminon",6,5,0,0,0,3.5,80,23,[1,1208,741,294,30],[60,1461,864,328,30],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["AMB-X","空瓶罐们",[180,60,0,0],[210,72,0,0],[230,80,0,0]]]],
  ["diy.char_4217_makoto",6,5,0,2,2,1.2,70,16,[1,2215,643,253,0],[60,2606,737,287,0],[[2,"cost",-1],[4,"atk",34],[6,"cost",-1]],[["PUM-Y","彼此的声音",[200,18,18,0],[257,27,27,0],[304,34,34,0]]]],
  ["diy.char_4048_doroth",6,5,1,1,1,0.85,70,12,[1,1186,476,142,0],[60,1395,546,162,0],[[2,"cost",-1],[4,"atk",27],[6,"cost",-1]],[["TRP-X","梦中人",[0,36,12,0],[0,50,22,0],[0,60,30,0]],["TRP-Y","童话书",[120,42,0,0],[140,50,0,0],[155,57,0,0]]]],
  ["diy.char_4123_ela",6,5,1,1,1,0.85,70,12,[1,1145,476,141,0],[60,1359,550,162,0],[[2,"cost",-1],[4,"atk",27],[6,"cost",-1]],[["TRP-Δ","社会期望背包",[0,36,12,0],[0,50,22,0],[0,60,30,0]]]],
  ["diy.char_2027_wang",6,5,1,1,1,0.85,70,12,[1,1169,482,144,0],[60,1375,553,164,0],[[2,"cost",-1],[4,"atk",27],[6,"cost",-1]],[["TRP-X","兽形棋盒",[100,36,0,0],[130,50,0,0],[150,60,0,0]]]],
  ["diy.char_1015_aglna2",6,5,0,2,2,1.5,70,18,[1,1884,628,410,0],[60,2216,739,483,0],[[2,"cost",-1],[4,"atk",33],[6,"cost",-1]],[]],
  ["diy.char_147_shining",6,5,1,1,1,2.85,70,20,[1,1451,424,110,0],[60,1558,494,129,0],[[2,"cost",-1],[4,"def",25],[5,"cost",-1]],[["PHY-X","“使徒”",[0,45,13,0],[0,55,17,0],[0,63,20,0]],["PHY-Y","干枯剑鞘",[0,35,0,0,"aspd",5],[0,50,0,0,"aspd",6],[0,60,0,0,"aspd",7]]]],
  ["diy.char_003_kalts",6,5,1,1,1,2.85,70,20,[1,1469,392,172,0],[60,1578,457,201,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",25],[6,"cost",-1]],[["PHY-X","Mon2tr",[0,35,15,0],[0,50,20,0],[0,60,25,0]],["PHY-Y","医者",[115,0,0,0,"aspd",5],[155,0,0,0,"aspd",6],[195,0,0,0,"aspd",7]],["ISW-α","凯尔希特限证章",[0,24,0,0,"aspd",5],[0,38,0,0,"aspd",6],[0,50,0,0,"aspd",7]]]],
  ["diy.char_1020_reed2",6,5,1,1,1,1.6,70,17,[1,1361,440,67,20],[60,1508,513,78,20],[[2,"cost",-1],[4,"atk",26],[5,"cost",-1]],[["INC-X","“赠予红龙的花冠”",[105,32,0,0],[145,42,0,0],[160,50,0,0]],["INC-Y","“独属自己的一隅”",[110,42,0,0],[135,54,0,0],[155,67,0,0]]]],
  ["diy.char_4056_titi",6,5,1,1,1,1.6,70,17,[1,1208,438,93,20],[60,1339,511,109,20],[[2,"cost",-1],[4,"atk",26],[5,"cost",-1]],[["INC-X","远方的礼物",[100,35,0,0],[125,45,0,0],[150,53,0,0]]]],
  ["diy.char_1052_kalts2",6,5,1,1,1,2.85,70,19,[1,1393,408,220,0],[60,1543,476,257,0],[[2,"cost",-1],[4,"atk",25],[5,"cost",-1]],[]],
  ["diy.char_136_hsguma",6,5,0,3,3,1.2,70,23,[1,2849,356,527,0],[60,3513,405,657,0],[[2,"cost",-1],[4,"def",30],[5,"cost",-1]],[["PRO-X","护身符",[125,0,85,0],[165,0,115,0],[200,0,140,0]],["PRO-Y","友人们的赠礼",[0,50,70,0,"block",1],[0,62,90,0,"block",1],[0,70,100,0,"block",1]]]],
  ["diy.char_2014_nian",6,5,0,3,3,1.5,70,23,[1,2737,513,529,0],[60,3375,583,660,0],[[2,"cost",-1],[3,"atk",24],[4,"def",30],[6,"cost",-1]],[["PRO-X","混沌阵列",[200,0,60,0],[280,35,70,0],[375,50,80,0]],["PRO-Y","“请勿叩门”",[320,35,21,0,"block",1],[440,55,26,0,"block",1],[550,70,30,0,"block",1]]]],
  ["diy.char_311_mudrok",6,5,0,3,3,1.6,70,36,[1,2867,687,463,10],[60,3570,816,555,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",29],[6,"cost",-1]],[["UNY-X","土石的根系",[245,55,0,0],[325,70,0,0],[400,80,0,0]],["UNY-Y","沃土的愿景",[0,60,50,0],[0,75,60,0],[0,85,70,0]]]],
  ["diy.char_4039_horn",6,5,0,3,3,2.8,70,28,[1,2200,776,452,0],[60,2775,882,563,0],[[2,"cost",-1],[4,"atk",30],[6,"cost",-1]],[["FOR-X","“典范之人”",[0,65,52,0],[0,85,62,0],[0,100,70,0]],["FOR-Y","旧日新装",[225,92,0,0],[300,108,0,0],[350,120,0,0]],["ISW-A","号角特限证章",[186,56,34,0],[230,69,42,0],[257,77,47,0]]]],
  ["diy.char_4194_rmixer",6,5,0,3,3,1.2,80,25,[1,2638,418,513,0],[60,3327,475,639,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["SPT-X","毛刷套装",[210,40,30,0],[250,48,37,0],[280,54,43,0]],["SPT-Y","“老朋友”",[0,60,50,0],[0,68,57,0],[0,74,63,0]]]],
  ["diy.char_4235_thumpy",6,5,0,3,3,1.6,70,26,[1,2565,536,430,10],[60,3194,625,516,10],[[2,"cost",-1],[4,"hp",270],[6,"cost",-1]],[["PRP-X","出发的勇气",[250,50,0,0],[350,65,0,0],[450,80,0,0]]]],
  ["diy.char_1044_hsgma2",6,5,0,3,3,1.6,70,26,[1,2592,533,431,15],[60,3228,622,517,15],[[2,"cost",-1],[3,"redeploy",-4],[4,"def",30],[6,"cost",-1]],[["AST-X","无迹",[190,55,0,0],[275,70,0,0],[325,80,0,0]]]],
  ["diy.char_2024_chyue",6,5,0,1,1,0.78,70,11,[1,2160,477,304,0],[60,2475,552,343,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",24],[6,"cost",-1]],[["FGT-X","“自晦及明”",[210,25,20,0],[240,35,25,0],[260,45,30,0]],["FGT-Y","“朔”",[0,52,25,0],[0,65,30,0],[0,75,35,0]]]],
  ["diy.char_172_svrash",6,5,0,2,2,1.3,70,20,[1,2022,577,329,10],[60,2379,667,374,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["LOR-X","雪境羽兽护理套组",[190,45,0,0],[270,60,0,0],[330,70,0,0]]]],
  ["diy.char_4182_oblvns",6,5,0,2,2,1.3,70,20,[1,1624,587,352,10],[60,1910,678,400,10],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["LOR-Y","无言的约定",[180,38,0,0,"aspd",5],[250,54,0,0,"aspd",6],[300,63,0,0,"aspd",7]]]],
  ["diy.char_617_sharp2",6,5,0,2,2,1.3,80,21,[1,1865,521,383,10],[60,2194,603,435,10],[],[["LOR-X","领主·Sharp证章",[180,38,0,0],[250,54,0,0],[300,63,0,0]]]],
  ["diy.char_010_chen",6,5,0,2,2,1.3,70,23,[1,2188,469,288,0],[60,2647,562,330,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",23],[6,"cost",-1]],[["SWO-X","罗德岛制式剑",[0,50,0,0,"aspd",5],[0,65,0,0,"aspd",6],[0,80,0,0,"aspd",7]],["SWO-Y","往昔时光",[0,52,28,0],[0,68,36,0],[0,85,42,0]]]],
  ["diy.char_017_huang",6,5,0,3,3,1.2,70,24,[1,2115,581,303,0],[60,2583,703,347,0],[[2,"cost",-1],[4,"atk",28],[6,"cost",-1]],[["CEN-X","过载的武器与过热的心脏",[240,50,0,0],[270,70,0,0],[285,86,0,0]],["CEN-Y","“稍后回来”",[300,40,0,0],[330,50,0,0],[345,66,0,0]]]],
  ["diy.char_1026_gvial2",6,5,0,3,3,1.2,70,24,[1,2179,582,320,0],[60,2661,704,367,0],[[2,"cost",-1],[4,"atk",28],[6,"cost",-1]],[["CEN-X","嘉维尔的折磨",[150,45,23,0],[180,60,29,0],[200,73,34,0]],["CEN-Y","好锯多磨",[155,21,50,0],[180,26,63,0],[200,29,71,0]],["RA-α","百炼嘉维尔特限证章",[160,46,30,0],[180,54,40,0],[200,62,50,0]]]],
  ["diy.char_1050_chen3",6,5,0,1,1,1.25,70,21,[1,2211,542,352,15],[60,2674,627,400,15],[[2,"cost",-1],[4,"atk",28],[6,"cost",-1]],[["AFT-X","记忆残页",[240,30,0,0],[340,48,0,0],[420,60,0,0]]]],
  ["diy.char_4121_zuole",6,5,0,1,1,1.2,70,26,[1,2893,647,267,0],[60,3533,735,299,0],[[2,"cost",-1],[3,"redeploy",-4],[4,"atk",26],[6,"cost",-1]],[["SBL-X","“岂苦夜长”",[0,55,40,0],[0,75,50,0],[0,90,60,0]],["SBL-Y","秉烛人的记录",[300,60,0,0],[340,73,0,0],[380,84,0,0]]]],
  ["diy.char_4011_lessng",6,5,0,1,1,1.5,80,21,[1,2798,866,232,0],[60,3384,984,262,0],[[2,"cost",-1],[3,"redeploy",-10],[4,"cost",-1],[6,"cost",-1]],[["DRE-X","沉锋之束",[230,17,17,0],[330,24,24,0],[400,30,30,0]],["DRE-Y","苦修者的抗压训练",[300,55,0,0],[390,70,0,0],[450,80,0,0]]]],
  ["diy.char_1032_excu2",6,5,0,2,2,1.3,70,23,[1,1967,586,396,0],[60,2314,666,439,0],[[2,"cost",-1],[3,"def",22],[4,"atk",26],[6,"cost",-1]],[["REA-X","待解答",[0,40,24,0,"aspd",5],[0,50,32,0,"aspd",6],[0,60,40,0,"aspd",7]],["REA-Y","已知悉",[280,45,0,0],[320,65,0,0],[350,80,0,0]]]],
  ["diy.char_1043_leizi2",6,5,0,3,3,1.2,70,12,[1,3206,306,417,15],[60,3642,342,466,15],[[2,"cost",-1],[4,"atk",29],[6,"cost",-1]],[["LIB-X","“一念”",[225,26,27,0],[270,35,31,0],[360,42,36,0]]]],
];
const CULTIVATE_PRESETS = {
  "e0_1": {"atk":1,"def":1,"hp":1},
  "e1_1": {"atk":1.05,"def":1.05,"hp":1},
  "e2_1": {"atk":1.1,"def":1.05,"hp":1.05},
  "e2_60": {"atk":1.1,"def":1.1,"hp":1.1},
};

const REGULATION_MODULE_LIMITS = {"1":1,"2":1,"3":1,"4":1,"5":1,"6":3};


function regulationPanel([level, hp, atk, def, res, cost]) {
  return { level, hp, atk, def, res, ...(cost === undefined ? {} : { cost }) };
}

function regulationModuleStage([hp, atk, def, res, ...extras]) {
  const stage = { hp, atk, def, res };
  for (let i = 0; i < extras.length; i += 2) stage[extras[i]] = extras[i + 1];
  return stage;
}
const OP_STATS = Object.fromEntries(REGULATION_STAT_ROWS.map(([
  id, stars, tier, ranged, normalBlock, eliteBlock, interval, redeploy, cost, normal, elite, steps, mods,
]) => {
  const pot = { atk: 0, hp: 0, def: 0, res: 0, aspd: 0, cost: 0, redeploy: 0, steps };
  for (const [, key, amount] of steps) pot[key] += amount;
  return [id, {
    stars, tier, position: ranged ? 'RANGED' : 'MELEE', block: { normal: normalBlock, elite: eliteBlock },
    interval, redeploy, cost, normal: regulationPanel(normal), elite: regulationPanel(elite), pot,
    mods: mods.map(([code, name, stage1, stage2, stage3]) => ({
      code, name, stage1: regulationModuleStage(stage1), stage2: regulationModuleStage(stage2), stage3: regulationModuleStage(stage3),
    })),
  }];
}));

// Round at wiki level interpolation and once after applying all panel bonuses.
function getMaxModuleLevel(tier, quality) {
  return quality === 'elite' ? REGULATION_MODULE_LIMITS[tier] ?? 0 : 0;
}
function computeRegulationStats(opId, {
  quality = 'normal', cultivate = 'e2_60', potential = 1, moduleCode = null, moduleLevel = 0,
} = {}) {
  if (!Object.prototype.hasOwnProperty.call(OP_STATS, opId)) return null;
  const op = OP_STATS[opId];
  const state = quality === 'elite' ? 'elite' : 'normal';
  const base = op[state];
  const bare = {
    level: base.level, hp: base.hp, atk: base.atk, def: base.def, res: base.res,
    block: op.block[state], interval: op.interval, redeploy: op.redeploy, cost: base.cost ?? op.cost, aspd: 100,
  };
  const limit = getMaxModuleLevel(op.tier, state);
  const selected = moduleCode === null ? null : op.mods.find(item => item.code === moduleCode);
  const effectiveModuleLevel = selected && Number.isFinite(moduleLevel)
    ? Math.max(0, Math.min(limit, Math.trunc(moduleLevel))) : 0;
  const stage = effectiveModuleLevel ? selected['stage' + effectiveModuleLevel] : {};
  const modifiers = { hp: 0, atk: 0, def: 0, res: 0, aspd: 0, cost: 0, redeploy: 0, block: 0, interval: 0 };
  const mod = { ...modifiers, ...stage };
  const pot = { ...modifiers };
  const rank = Number.isFinite(potential) ? Math.max(1, Math.min(6, Math.trunc(potential))) : 1;
  for (const [unlockedAt, key, delta] of op.pot.steps) {
    if (rank >= unlockedAt) pot[key] += delta;
  }
  const factors = Object.prototype.hasOwnProperty.call(CULTIVATE_PRESETS, cultivate) ? CULTIVATE_PRESETS[cultivate] : CULTIVATE_PRESETS.e2_60;
  const final = { level: bare.level };
  for (const key of Object.keys(modifiers)) {
    const total = (bare[key] + pot[key] + mod[key]) * (factors[key] ?? 1);
    final[key] = key === 'interval' ? total : Math.round(total);
  }
  return { bare, pot, mod, cultivate: { ...factors }, final, moduleLevel: effectiveModuleLevel, potential: rank };
}


// --- src/aegirDps.mjs ---
// 克莱门莎三技能，空白木桩。装备参数按游戏 ID 索引。
const DPS_MODEL_EQUIPMENT_BY_GAME_ID = new Map(Object.entries({
  "chess_item_6_03_e_a": {
    "id": "isomorph",
    "advanced": false
  },
  "chess_item_6_12_e_a": {
    "advanced": true,
    "attack": 0.5,
    "trueScale": 0.3,
    "id": "pegasus"
  },
  "chess_item_6_08_e_a": {
    "advanced": true,
    "kineticSpeed": 2,
    "kineticCap": 60,
    "boltProb": 0.3,
    "boltCooldown": 0.5,
    "boltScale": 1,
    "critProb": 0.3,
    "critScale": 1.3,
    "id": "kinetic"
  },
  "chess_item_3_02_e_a": {
    "scope": 1.3,
    "scopeRadius": 3,
    "id": "scope",
    "pact": "preciShip",
    "advanced": false
  },
  "chess_item_3_02_e_b": {
    "advanced": true,
    "scope": 1.5,
    "scopeRadius": 3,
    "id": "scope-plus",
    "pact": "preciShip"
  },
  "chess_item_5_10_e_a": {
    "burstScale": 1.3,
    "id": "bottled-reaction",
    "advanced": false
  },
  "chess_item_5_10_e_b": {
    "advanced": true,
    "burstScale": 1.5,
    "id": "bottled-reaction-plus"
  },
  "chess_item_3_03_e_a": {
    "knife": 0.05,
    "knifeCap": 10,
    "id": "yan-knife",
    "pact": "yanShip",
    "advanced": false
  },
  "chess_item_3_03_e_b": {
    "advanced": true,
    "knife": 0.08,
    "knifeCap": 10,
    "id": "yan-knife-plus",
    "pact": "yanShip"
  },
  "chess_item_2_04_e_a": {
    "spRate": 0.15,
    "id": "tea",
    "pact": "sargonShip",
    "advanced": false
  },
  "chess_item_2_04_e_b": {
    "advanced": true,
    "spRate": 0.25,
    "id": "tea-plus",
    "pact": "sargonShip"
  },
  "chess_item_1_01_e_a": {
    "attack": 0.15,
    "id": "hammer",
    "pact": "victoriaShip",
    "advanced": false
  },
  "chess_item_1_01_e_b": {
    "advanced": true,
    "attack": 0.25,
    "id": "hammer-plus",
    "pact": "victoriaShip"
  },
  "chess_item_4_05_e_a": {
    "attack": 0.3,
    "burnRatio": 0.1,
    "id": "hammer-burning",
    "pact": "victoriaShip",
    "hammer": "burning",
    "advanced": false
  },
  "chess_item_4_05_e_b": {
    "advanced": true,
    "attack": 0.5,
    "burnRatio": 0.1,
    "id": "hammer-burning-plus",
    "pact": "victoriaShip",
    "hammer": "burning"
  },
  "chess_item_3_08_e_a": {
    "attack": 0.25,
    "id": "hammer-sturdy",
    "pact": "victoriaShip",
    "hammer": "sturdy",
    "advanced": false
  },
  "chess_item_3_08_e_b": {
    "advanced": true,
    "attack": 0.45,
    "id": "hammer-sturdy-plus",
    "pact": "victoriaShip",
    "hammer": "sturdy"
  },
  "chess_item_3_09_e_a": {
    "attack": 0.25,
    "hammerSpeed": 30,
    "id": "hammer-speed",
    "pact": "victoriaShip",
    "hammer": "speed",
    "advanced": false
  },
  "chess_item_3_09_e_b": {
    "advanced": true,
    "attack": 0.45,
    "hammerSpeed": 30,
    "id": "hammer-speed-plus",
    "pact": "victoriaShip",
    "hammer": "speed"
  },
  "chess_item_2_03_e_a": {
    "attack": 0.2,
    "id": "hammer-tremor",
    "pact": "victoriaShip",
    "hammer": "tremor",
    "advanced": false
  },
  "chess_item_2_03_e_b": {
    "advanced": true,
    "attack": 0.35,
    "id": "hammer-tremor-plus",
    "pact": "victoriaShip",
    "hammer": "tremor"
  },
  "chess_item_5_07_e_a": {
    "attack": 0.3,
    "shockPen": 0.3,
    "id": "hammer-shock",
    "pact": "victoriaShip",
    "hammer": "shock",
    "advanced": false
  },
  "chess_item_5_07_e_b": {
    "advanced": true,
    "attack": 0.5,
    "shockPen": 0.3,
    "id": "hammer-shock-plus",
    "pact": "victoriaShip",
    "hammer": "shock"
  },
  "chess_item_6_11_e_a": {
    "ultimateAtk": 0.2,
    "burnRatio": 0.1,
    "hammerSpeed": 30,
    "shockPen": 0.3,
    "id": "hammer-ultimate",
    "pact": "victoriaShip",
    "advanced": false
  },
  "chess_item_4_10_e_a": {
    "id": "ice",
    "pact": "kjeragShip",
    "advanced": false
  },
  "chess_item_4_10_e_b": {
    "advanced": true,
    "id": "ice-plus",
    "pact": "kjeragShip"
  },
  "chess_item_3_06_e_a": {
    "attack": 0.4,
    "speed": -10,
    "id": "aegir-blade",
    "pact": "egirShip",
    "advanced": false
  },
  "chess_item_3_06_e_b": {
    "advanced": true,
    "attack": 0.6,
    "speed": -10,
    "id": "aegir-blade-plus",
    "pact": "egirShip"
  },
  "chess_item_3_01_e_a": {
    "speed": 15,
    "id": "suit",
    "pact": "siracusaShip",
    "advanced": false
  },
  "chess_item_3_01_e_b": {
    "advanced": true,
    "speed": 25,
    "id": "suit-plus",
    "pact": "siracusaShip"
  },
  "chess_item_4_04_e_a": {
    "flag": 1.35,
    "decay": 0.04,
    "flagStart": 15,
    "flagStep": 0.5,
    "id": "flag",
    "pact": "kazimierzShip",
    "advanced": false
  },
  "chess_item_4_04_e_b": {
    "advanced": true,
    "flag": 1.6,
    "decay": 0.07,
    "flagStart": 15,
    "flagStep": 0.5,
    "id": "flag-plus",
    "pact": "kazimierzShip"
  },
  "chess_item_3_12_e_a": {
    "respirator": 0.2,
    "stackCap": 2,
    "id": "respirator",
    "pact": "ursusShip",
    "advanced": false
  },
  "chess_item_3_12_e_b": {
    "advanced": true,
    "respirator": 0.3,
    "stackCap": 3,
    "id": "respirator-plus",
    "pact": "ursusShip"
  },
  "chess_item_3_14_e_a": {
    "boneHits": 1,
    "boneScale": 0.25,
    "id": "bone",
    "pact": "iberiaShip",
    "advanced": false
  },
  "chess_item_3_14_e_b": {
    "advanced": true,
    "boneHits": 2,
    "boneScale": 0.25,
    "id": "bone-plus",
    "pact": "iberiaShip"
  },
  "chess_item_4_09_e_a": {
    "knockoutSp": 2,
    "id": "drum",
    "pact": "lethaniaShip",
    "advanced": false
  },
  "chess_item_4_09_e_b": {
    "advanced": true,
    "knockoutSp": 4,
    "id": "drum-plus",
    "pact": "lethaniaShip"
  },
  "chess_item_3_04_e_a": {
    "allySp": 3,
    "id": "ration",
    "pact": "swiftShip",
    "advanced": false
  },
  "chess_item_3_04_e_b": {
    "advanced": true,
    "allySp": 6,
    "id": "ration-plus",
    "pact": "swiftShip"
  },
  "chess_item_2_10_e_a": {
    "turbo": 2,
    "turboCap": 20,
    "id": "turbo",
    "pact": "skillfulShip",
    "advanced": false
  },
  "chess_item_2_10_e_b": {
    "advanced": true,
    "turbo": 3,
    "turboCap": 20,
    "id": "turbo-plus",
    "pact": "skillfulShip"
  },
  "chess_item_1_02_e_a": {
    "id": "stead-shield",
    "pact": "steadShip",
    "advanced": false
  },
  "chess_item_1_02_e_b": {
    "advanced": true,
    "id": "stead-shield-plus",
    "pact": "steadShip"
  },
  "chess_item_3_10_e_a": {
    "id": "grenade",
    "pact": "raidShip",
    "advanced": false
  },
  "chess_item_3_10_e_b": {
    "advanced": true,
    "id": "grenade-plus",
    "pact": "raidShip"
  },
  "chess_item_2_01_e_a": {
    "id": "launcher",
    "pact": "indomShip",
    "advanced": false
  },
  "chess_item_2_01_e_b": {
    "advanced": true,
    "id": "launcher-plus",
    "pact": "indomShip"
  },
  "chess_item_2_09_e_a": {
    "id": "aid-kit",
    "pact": "docShip",
    "advanced": false
  },
  "chess_item_2_09_e_b": {
    "advanced": true,
    "id": "aid-kit-plus",
    "pact": "docShip"
  },
  "chess_item_3_07_e_a": {
    "id": "arcane-circle",
    "pact": "arcaneShip",
    "advanced": false
  },
  "chess_item_3_07_e_b": {
    "advanced": true,
    "id": "arcane-circle-plus",
    "pact": "arcaneShip"
  }
}));
// 20 帧/秒，按攻速 20 至 600 索引的出手间隔实测表（帧）。
const intervals = [120,114,109,106,100,96,92,89,86,83,80,79,75,73,71,69,67,65,63,62,60,59,57,56,55,55,52,51,50,49,48,47,46,45,46,44,43,42,43,41,40,41,39,38,38,37,38,36,35,35,34,34,35,33,34,32,32,31,31,32,30,30,29,29,29,28,28,28,27,27,27,28,26,26,26,25,25,25,26,24,24,24,24,23,23,23,23,24,22,22,22,22,23,21,21,21,21,21,22,20,20,20,20,20,21,19,19,19,19,19,20,18,18,18,18,18,18,18,19,17,17,17,17,17,17,17,18,16,16,16,16,16,16,16,16,17,17,15,15,15,15,15,15,15,15,15,16,16,14,14,14,14,14,14,14,14,14,14,15,15,15,13,13,13,13,13,13,13,13,13,13,13,14,14,14,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4];
const byId = new Map([...DPS_MODEL_EQUIPMENT_BY_GAME_ID.values()].map(g => [g.id,g]));
function calculateDps({stage, potential, growth, pacts, loadout, cold, options:o}) {
  const gear = loadout.slice(0,2).map(id => byId.get(id)).filter(Boolean);
  const sum = key => gear.reduce((s,g) => s + (g[key] || 0),0);
  const count = id => gear.filter(g => g.id === id).length;
  const active = id => pacts[id]?.enabled;
  const layers = id => active(id) ? Math.min(999,pacts[id].layers) : 0;
  const joined = id => active(id) && count("isomorph") && gear.some(g => g.pact === id);
  const hammers = new Set(gear.map(g => g.hammer).filter(Boolean));
  for (const key of Object.keys(o)) {
    if (key.startsWith("other") && o[key]) hammers.add(key.slice(5).toLowerCase());
  }
  const base = (stage ? 867 : 763) + (potential >= 4 ? 35 : 0);
  const panel = Math.round(base * (100 + growth) / 100);
  let bonus = o.atkPct / 100;
  if (joined("victoriaShip") && pacts.victoriaShip.count >= 6) bonus += .4 * (gear.length + sum("advanced"));
  if (stage && active("suntShip")) bonus += .3;
  bonus += sum("attack") + sum("knife") + sum("respirator") + sum("ultimateAtk") * hammers.size;
  const atk = panel * (1 + bonus) + (o.flatAtk + (active("egirShip") ? o.swallowedAtk : 0));
  const speed = 100 + o.speed + sum("speed") + gear.reduce((s,g) => s +
    (g.hammer === "speed" || (g.ultimateAtk && hammers.has("speed")) ? g.hammerSpeed : 0),0)
    + ((o.nearSkillful || joined("skillfulShip")) && active("skillfulShip") ? 10 + layers("skillfulShip") : 0)
    + (layers("raidShip") >= 50 ? 50 : 0);
  const crossbows = count("kinetic");
  const speedAt = t => Math.min(600,Math.max(20,speed + 2 * crossbows * Math.min(hits,60)
    + gear.reduce((s,g) => s + (g.turbo ? g.turbo * Math.min(g.turboCap,Math.floor(t/20)) : 0),0)));
  const delay = t => intervals[Math.round(speedAt(t))-20];
  const coldFactor = joined("kjeragShip") ? (cold === "none" ? 1.25 : 1.35 + .01 * layers("kjeragShip")) : 1;
  const victoria = joined("victoriaShip") ? 1.25 + .008 * layers("victoriaShip") : 1;
  const crit = 1 + (potential >= 3 ? .5 : .35) / 4;
  const physical = crit * 1.09 ** crossbows;
  const extra = sum("trueScale") + gear.reduce((s,g) => s + (g.boneHits ? g.boneHits*g.boneScale : 0),0);
  const recovery = Math.round(160 / (1 + .01 * Math.floor(layers("egirShip") / (stage ? 10 : 20))));
  let hits = 0, breaks = 0, damage = 0, water = 0, ready = 0, last = -70;
  const impact = new Uint8Array(700);
  let bolts = [];
  function power(t) {
    let value = atk * victoria * coldFactor;
    for (const g of gear) {
      if (g.scope && g.scopeRadius < 3.5) value *= g.scope;
      if (g.burstScale && t < ready) value *= g.burstScale;
      if (g.flag) value *= Math.max(1,g.flag-g.decay*Math.max(0,Math.floor((t/20-g.flagStart)/g.flagStep)));
    }
    return value;
  }
  // 先处理当帧落弹，再处理普攻。侵蚀恢复期间不累积新损伤。
  let next = delay(0);
  for (let t=1;t<=700;t++) {
    if (impact[t]) damage += power(t) * ((stage ? 2.7 : 2.5)*physical + (stage ? 2 : 1.8)*1.09**crossbows + 2*extra);
    if (t !== next) continue;
    next += delay(t);
    const hit = power(t) * (stage ? 2 : 1.8) * physical;
    damage += hit;
    if (t >= ready) water += hit * .2;
    if (water >= 2000) {
      water = 0;
      breaks++;
      ready = t + recovery;
      damage += 5000;
      if (t-last >= 70) {
        last = t;
        for (let frame=t+20;frame<=t+60;frame+=20) impact[frame]++;
      }
    }
    damage += extra * power(t);
    if (crossbows && hits >= 60) {
      bolts = bolts.filter(b => t-b.t < 10);
      const chance = .3 * Math.max(0,1-bolts.reduce((s,b)=>s+b.chance,0));
      damage += chance * crossbows * power(t) * (physical + extra);
      bolts.push({t,chance});
    }
    hits++;
  }
  return {attackPanel:atk,effectiveSpeed:Math.max(20,Math.min(600,speed)),breaks,damage,seconds:35,dps:damage/35};
}


// --- src/aegirData.mjs ---
const AEGIR_ISOMORPHISM_ID = "chess_item_6_03_e_a";
const AEGIR_BLADE_NORMAL_ID = "chess_item_3_06_e_a";
const AEGIR_BLADE_ELITE_ID = "chess_item_3_06_e_b";
const AEGIR_SKILLFUL_GLOVES_NORMAL_ID = "chess_item_2_10_e_a";
const AEGIR_SKILLFUL_GLOVES_ELITE_ID = "chess_item_2_10_e_b";
const AEGIR_SKADI2_ID = "char_1012_skadi2";
const AEGIR_CETSYR_ID = "char_4134_cetsyr";
const AEGIR_CLEMNT_ID = "char_4231_clemnt";
const AEGIR_GHOST2_ID = "char_1023_ghost2";
const AEGIR_ULPIA_ID = "char_4145_ulpia";
const AEGIR_UDFLOW_ID = "char_4137_udflow";
const AEGIR_MIZUKI_ID = "char_437_mizuki";
const AEGIR_GLADY_ID = "char_474_glady";
const AEGIR_SKADI_ID = "char_263_skadi";
const AEGIR_CUTTLE_ID = "char_218_cuttle";
const AEGIR_GHOST_ID = "char_143_ghost";
const AEGIR_MAX_POPULATION = 9;
const AEGIR_DEFAULT_POPULATION = 8;
const AEGIR_MAX_ROSTER_EXTRA_UNITS = 4;
const AEGIR_MAX_STACKS = 999;
const AEGIR_DEVOUR_DAMAGE = 5000;
const AEGIR_SIX_TRIGGERS = 3;
const AEGIR_BARD_RADIUS = 2;
function aegirSeabornDistance(x, y, unit) {
  return Math.max(Math.abs(x - unit.x), Math.abs(y - unit.y));
}
const AEGIR_SEABORN_ICON = "./assets/seaborn.svg";
const AEGIR_DIRECTIONS = {
  up: { dx: 0, dy: -1, label: "上", arrow: "↑" },
  right: { dx: 1, dy: 0, label: "右", arrow: "→" },
  down: { dx: 0, dy: 1, label: "下", arrow: "↓" },
  left: { dx: -1, dy: 0, label: "左", arrow: "←" },
};
const AEGIR_CLOCKWISE = {
  up: "right",
  right: "down",
  down: "left",
  left: "up",
};
const AEGIR_CULTIVATE_OPTIONS = [
  { id: "e0_1", label: "精0 (×1.00)", short: "精0", ...CULTIVATE_PRESETS.e0_1 },
  { id: "e1_1", label: "精1 (攻防+5%)", short: "精1", ...CULTIVATE_PRESETS.e1_1 },
  { id: "e2_1", label: "精2 Lv1 (攻+10% 血+5%)", short: "精2·1", ...CULTIVATE_PRESETS.e2_1 },
  { id: "e2_60", label: "精2 Lv60 (全+10%)", short: "精2·60", ...CULTIVATE_PRESETS.e2_60 },
];
const AEGIR_CORE_IDS = [
  AEGIR_CLEMNT_ID,
  AEGIR_SKADI2_ID,
  AEGIR_ULPIA_ID,
  AEGIR_GLADY_ID,
  AEGIR_MIZUKI_ID,
  AEGIR_GHOST2_ID,
  AEGIR_SKADI_ID,
  AEGIR_UDFLOW_ID,
  AEGIR_CUTTLE_ID,
  AEGIR_GHOST_ID,
];
const AEGIR_CORE_SET = new Set(AEGIR_CORE_IDS);
const AEGIR_BARD_SET = new Set([AEGIR_SKADI2_ID, AEGIR_CETSYR_ID]);
const AEGIR_CONFIGURABLE_SET = new Set([...AEGIR_CORE_IDS, AEGIR_CETSYR_ID]);
const AEGIR_OPERATOR_META = {
  [AEGIR_GHOST_ID]: {
    role: "低阶叠层 / 高攻速群攻",
    summary: "部署时阿戈尔层数 +1/+2；攻速快且群攻，前期常用小鱼王。",
    defaultModule: "CEN-X",
  },
  [AEGIR_CUTTLE_ID]: {
    role: "远程高攻鱼粮",
    summary: "可落高台的 2 阶高白值狙击，击倒敌我叠加阿戈尔/助力层数。",
    defaultModule: "DEA-X",
  },
  [AEGIR_UDFLOW_ID]: {
    role: "周边 4 格攻速拐",
    summary: "部署时每 20/10 层阿戈尔，自身及周围 4 格干员攻速 +1（持续 30s）。",
    auraType: "aspd4",
    divisorNormal: 20,
    divisorElite: 10,
    defaultModule: "SPT-X",
  },
  [AEGIR_SKADI_ID]: {
    role: "高白值鱼粮 / 叠层",
    summary: "3 阶高攻高血近卫，部署时阿戈尔层数 +4/+8，极适合作为被吞噬鱼粮。",
    defaultModule: "DRE-X",
  },
  [AEGIR_GHOST2_ID]: {
    role: "替身保活 / 周围 8 格回技",
    summary: "受致命吞噬伤害时切替身而非被击倒，不占复活/换人名额，并使周围 8 格阿戈尔回 5/10 技力。",
    hasSubstitute: true,
    spNormal: 5,
    spElite: 10,
    defaultModule: "PUM-X",
  },
  [AEGIR_MIZUKI_ID]: {
    role: "阿戈尔+灵巧双户口",
    summary: "自带【阿戈尔 + 灵巧】双盟约，在场即可为核心提供 4 格/8 格灵巧攻速光环。",
    defaultModule: "AMB-Y",
  },
  [AEGIR_GLADY_ID]: {
    role: "休整发牌 / 阿戈尔成员",
    summary: "休整期获取低阶阿戈尔，配合【猎人战法】策略可将 6 阿戈尔复活转为整备区换人。",
    defaultModule: "HOK-X",
  },
  [AEGIR_ULPIA_ID]: {
    role: "顶级白值鱼粮 / 4 格攻%拐",
    summary: "超高纯白值攻血；部署时每 20/10 层阿戈尔，自身及周围 4 格攻击力 +1%（持续 30s）。",
    auraType: "atkPct4",
    divisorNormal: 20,
    divisorElite: 10,
    defaultModule: "CRU-Y",
  },
  [AEGIR_SKADI2_ID]: {
    role: "鼓舞核心（含海嗣）",
    summary: "S2 (30%/45%) / S3 (65%/80%) 本体菱形 13 格，海嗣周围 8 格；鼓舞基数含吞噬攻但仅额外计入六维盟约加攻；与魔王/其他红蒂鼓舞不叠加，取最高值。",
    inspireRatios: {
      s2: { initial: 0.30, elite: 0.45, label: "S2 永续" },
      s3: { initial: 0.65, elite: 0.80, label: "S3 爆发" },
    },
    defaultModule: "BAR-X",
  },
  [AEGIR_CETSYR_ID]: {
    role: "调和鼓舞（与红蒂不叠加）",
    summary: "S2 提供 13 格攻击力鼓舞，S3 提供 21 格最大生命值鼓舞（普通 65% / 精锐 80%）。同类取最高，吟游者不受鼓舞。自带调和，可参与阿戈尔吞噬。",
    inspireRatios: {
      s2: { initial: 0.65, elite: 0.80, label: "S2 明日渺远不及" },
      s3: { initial: 0.65, elite: 0.80, label: "S3 编织重构现世" },
    },
    defaultModule: "BAR-X",
  },
  [AEGIR_CLEMNT_ID]: {
    role: "默认主 C 核心",
    summary: "6 阶阿戈尔主 C；战斗开始时每 20/10 层使全场敌人侵蚀损伤冷却恢复速度 +1%。",
    defaultModule: null,
  },
};
const AEGIR_PITH_ID = "char_616_pithst";
const AEGIR_STRATEGIES = [
  {
    id: "",
    name: "无策略",
    short: "默认 6 阿戈尔复活",
    description: "6 名不同【阿戈尔】在场时，前 3 名首次被击倒的【阿戈尔】干员立刻原地复活（不再二次吞噬）。",
  },
  {
    id: "band_egir",
    name: "猎人战法（歌蕾蒂娅）",
    short: "6 阿戈尔改为整备区换人",
    description: "6 名不同【阿戈尔】在场时，前 3 名首次被击倒的【阿戈尔】干员改为从整备区最右侧召唤可部署至当前位置的【阿戈尔】干员。",
  },
  {
    id: "band_clementia",
    name: "崇高牺牲（克莱门莎）",
    short: "阿戈尔阵亡额外叠层",
    description: "【阿戈尔】干员被击倒时，使已激活的【阿戈尔】盟约额外叠加等同于该干员等阶的层数。",
  },
  {
    id: "band_pith",
    name: "优等生（Pith）",
    short: "赠送调和干员",
    description: "获得一名盟约·辅助干员。上场后核心盟约人数 +1，多名调和只补一次，均享受已激活核心盟约效果。",
  },
];
const AEGIR_STRATEGY_MAP = new Map(AEGIR_STRATEGIES.map((s) => [s.id, s]));
const AEGIR_OP_MAP = new Map(GAME_DATA.operators.map((op) => [op.id, op]));
const AEGIR_BOND_MAP = new Map(GAME_DATA.bonds.map((b) => [b.id, b]));
const AEGIR_EQUIP_MAP = new Map(GAME_DATA.equipment.map((eq) => [eq.id, eq]));

// Map bondId -> default transfer equipment ids
const AEGIR_BOND_GRANT_EQUIPS = (() => {
  const map = new Map();
  for (const eq of GAME_DATA.equipment) {
    if (!eq.grantsBond) continue;
    const entry = map.get(eq.grantsBond) || { normal: null, elite: null, all: [] };
    entry.all.push(eq.id);
    if (eq.id.endsWith("_e_a") && !entry.normal) entry.normal = eq.id;
    if (eq.id.endsWith("_e_b") && !entry.elite) entry.elite = eq.id;
    map.set(eq.grantsBond, entry);
  }
  return map;
})();

// Curated Aegir-relevant equipment list for fast selection in inspector
const AEGIR_CURATED_EQUIPS = [
  // Transfer / Aegir / Skillful
  { id: "chess_item_3_06_e_a", group: "转职 / 核心", tag: "阿戈尔 · 攻+40% 速-10" },
  { id: "chess_item_3_06_e_b", group: "转职 / 核心", tag: "阿戈尔(进) · 攻+60% 速-10" },
  { id: "chess_item_2_10_e_a", group: "转职 / 核心", tag: "灵巧 · 渐进攻速" },
  { id: "chess_item_2_10_e_b", group: "转职 / 核心", tag: "灵巧(进) · 渐进攻速" },
  // HP / Survival / Intentional-Death
  { id: "chess_item_5_05_e_a", group: "生命 / 保活", tag: "血+60%" },
  { id: "chess_item_6_12_e_a", group: "生命 / 保活", tag: "血+60% 攻+50%" },
  { id: "chess_item_4_02_e_a", group: "生命 / 保活", tag: "血+40%" },
  { id: "chess_item_4_02_e_b", group: "生命 / 保活", tag: "血+60%" },
  { id: "chess_item_3_05_e_a", group: "生命 / 保活", tag: "血+25%(前空+15%)" },
  { id: "chess_item_3_05_e_b", group: "生命 / 保活", tag: "血+45%(前空+25%)" },
  { id: "chess_item_1_07_e_a", group: "生命 / 保活", tag: "血+15% 阻-1" },
  { id: "chess_item_1_07_e_b", group: "生命 / 保活", tag: "血+25% 阻-1" },
  { id: "chess_item_2_01_e_a", group: "生命 / 保活", tag: "血-30%（主动献祭）" },
  // ATK / ASPD
  { id: "chess_item_6_01_e_a", group: "攻击 / 攻速", tag: "攻+50%" },
  { id: "chess_item_6_09_e_a", group: "攻击 / 攻速", tag: "攻+30% 速+30" },
  { id: "chess_item_6_10_e_a", group: "攻击 / 攻速", tag: "攻+30% 速+30" },
  { id: "chess_item_1_05_e_a", group: "攻击 / 攻速", tag: "攻+40%" },
  { id: "chess_item_1_05_e_b", group: "攻击 / 攻速", tag: "攻+60%" },
  { id: "chess_item_1_01_e_a", group: "攻击 / 攻速", tag: "攻+15%" },
  { id: "chess_item_1_01_e_b", group: "攻击 / 攻速", tag: "攻+25%" },
  { id: "chess_item_3_01_e_a", group: "攻击 / 攻速", tag: "自速+15 两侧+10" },
  { id: "chess_item_3_01_e_b", group: "攻击 / 攻速", tag: "自速+25 两侧+15" },
  { id: "chess_item_5_01_e_a", group: "攻击 / 攻速", tag: "攻+30%" },
  { id: "chess_item_5_01_e_b", group: "攻击 / 攻速", tag: "攻+50%" },
  { id: "chess_item_3_12_e_a", group: "攻击 / 攻速", tag: "阻+1 攻+20%" },
  { id: "chess_item_5_11_e_a", group: "攻击 / 攻速", tag: "阻+2" },
];
function aegirGetOperator(opId) {
  return AEGIR_OP_MAP.get(opId) || null;
}
function aegirGetOpStats(opId) {
  return Object.prototype.hasOwnProperty.call(OP_STATS, opId) ? OP_STATS[opId] : null;
}
function aegirGetEquipment(eqId) {
  return AEGIR_EQUIP_MAP.get(eqId) || null;
}
function aegirGetBond(bondId) {
  return AEGIR_BOND_MAP.get(bondId) || null;
}
function aegirGetEquipStats(eqId, { frontEmpty = false, activeBondCount = 0 } = {}) {
  const eq = AEGIR_EQUIP_MAP.get(eqId);
  if (!eq || !Array.isArray(eq.effects)) {
    return { atkPct: 0, hpPct: 0, defPct: 0, aspd: 0, block: 0, sideAspd: 0 };
  }
  let atkPct = 0;
  let hpPct = 0;
  let defPct = 0;
  let aspd = 0;
  let block = 0;
  let sideAspd = 0;

  for (const eff of eq.effects) {
    const p = eff.params || {};
    const k = p.key || "";
    if (k === "attr_common_global_buff") {
      if (typeof p.def === "number") defPct += p.def;
      if (typeof p.atk === "number") atkPct += p.atk;
      if (typeof p.max_hp === "number") hpPct += p.max_hp;
      if (typeof p.attack_speed === "number") aspd += p.attack_speed;
      if (typeof p.block_cnt === "number") block += p.block_cnt;
    } else if (k === "act1autochess_equip_acarm044_global_buff") {
      // 加速维式重锤：攻速 +30
      if (typeof p.attack_speed === "number") aspd += p.attack_speed;
    } else if (k === "act1autochess_equip_acarm049_global_buff") {
      // 歌利亚头盔
      hpPct += (p.init_max_hp || 0) + (frontEmpty ? (p.ex_max_hp || 0) : 0);
    } else if (k === "act1autochess_equip_acarm056_global_buff") {
      // 不屈弹射器
      if (typeof p.max_hp === "number") hpPct += p.max_hp;
    } else if (k === "act3autochess_equip_acarm127_global_buff") {
      // 雪祀之衣
      if (typeof p.block_cnt === "number") block += p.block_cnt;
    } else if (k === "act3autochess_equip_acarm138_global_buff") {
      // 乌萨斯呼吸器（初始1层）
      if (typeof p.block_cnt_cell === "number") block += p.block_cnt_cell;
      if (typeof p.atk_cell === "number") atkPct += p.atk_cell;
    } else if (k === "act3autochess_equip_acarm141_global_buff") {
      // 佣兵名牌：每有一种激活的盟约，攻/血 +6%/+12%（最多8次）
      const layers = Math.min(p.max_layer || 8, Math.max(0, activeBondCount));
      if (typeof p.atk === "number") atkPct += p.atk * layers;
      if (typeof p.hp === "number") hpPct += p.hp * layers;
    } else if (k === "act3autochess_equip_acarm147_global_buff") {
      // 不退者力场 / 卫护系统
      if (typeof p.block_cnt === "number") block += p.block_cnt;
    } else if (k === "act3autochess_equip_acarm153_global_buff") {
      // 汲取者之心 / 汲取者之镰
      if (typeof p.atk === "number") atkPct += p.atk;
      if (typeof p.attack_speed === "number") aspd += p.attack_speed;
    } else if (k === "act2autochess_equip_acarm121_ability") {
      // 叙拉古正装：左右两侧友方攻速
      if (typeof p.attack_speed === "number") sideAspd += p.attack_speed;
    }
  }
  return { atkPct, hpPct, defPct, aspd, block, sideAspd };
}
function aegirEquipLabel(eqId) {
  const eq = AEGIR_EQUIP_MAP.get(eqId);
  if (!eq) return eqId;
  const suffix = eqId.endsWith("_e_b") ? "(进)" : eq.tier < 5 && eqId.endsWith("_e_a") ? "(普)" : "";
  return `${eq.name}${suffix}`;
}

const AEGIR_CURATED_TAG_MAP = new Map(AEGIR_CURATED_EQUIPS.map((c) => [c.id, c.tag]));
const AEGIR_FEATURED_EQUIP_IDS = [
  AEGIR_ISOMORPHISM_ID,
  "chess_item_3_02_e_b",
  "chess_item_3_02_e_a",
  "chess_item_6_08_e_a",
  "chess_item_6_12_e_a",
  "chess_item_3_06_e_b",
  "chess_item_3_06_e_a",
  "chess_item_2_10_e_b",
  "chess_item_2_10_e_a",
];
const AEGIR_TIER_NAMES = {
  6: "Ⅵ阶装备",
  5: "Ⅴ阶装备",
  4: "Ⅳ阶装备",
  3: "Ⅲ阶装备",
  2: "Ⅱ阶装备",
  1: "Ⅰ阶装备",
};

function aegirShortEquipDesc(eq) {
  if (!eq) return "";
  if (eq.id === AEGIR_ISOMORPHISM_ID) return "配信物转职";
  if (AEGIR_CURATED_TAG_MAP.has(eq.id)) return AEGIR_CURATED_TAG_MAP.get(eq.id);
  const raw = String(eq.description || "").replace(/\s+/g, " ").trim();
  if (!raw) return eq.grantsBond ? `转职：${AEGIR_BOND_MAP.get(eq.grantsBond)?.name || eq.grantsBond}` : "";
  const firstClause = raw.split(/[；。\n]/)[0].trim();
  const compact = firstClause.length > 22 ? `${firstClause.slice(0, 22)}…` : firstClause;
  return compact;
}

let _cachedAllEquipOptions = null;

const AEGIR_EQUIP_ICON_FILES = {
  chess_item_1_01: "victoria_hammer.svg",
  chess_item_1_02: "stead_shield.svg",
  chess_item_1_03: "chess_item_1_03_e_a.svg",
  chess_item_1_04: "chess_item_1_04_e_a.svg",
  chess_item_1_05: "originium_solvent.svg",
  chess_item_1_06: "iridescent_drink.svg",
  chess_item_1_07: "snow_robe.svg",
  chess_item_2_01: "indom_launcher.svg",
  chess_item_2_02: "chess_item_2_02_e_a.svg",
  chess_item_2_03: "victoria_tremble.svg",
  chess_item_2_04: "sargon_tea.svg",
  chess_item_2_05: "chess_item_2_05_e_a.svg",
  chess_item_2_06: "chess_item_2_06_e_a.svg",
  chess_item_2_07: "chess_item_2_07_e_a.svg",
  chess_item_2_08: "recommendation_letter.svg",
  chess_item_2_09: "doc_medkit.svg",
  chess_item_2_10: "skillful_gloves.svg",
  chess_item_3_01: "siracusa_suit.svg",
  chess_item_3_02: "preci_scope.svg",
  chess_item_3_03: "yan_dagger.svg",
  chess_item_3_04: "swift_rations.svg",
  chess_item_3_05: "goliath_helmet.svg",
  chess_item_3_06: "egir_blade.svg",
  chess_item_3_07: "arcane_circle.svg",
  chess_item_3_08: "victoria_sturdy.svg",
  chess_item_3_09: "victoria_haste.svg",
  chess_item_3_10: "raid_grenade.svg",
  chess_item_3_11: "chess_item_3_11_e_a.svg",
  chess_item_3_12: "ursus_respirator.svg",
  chess_item_3_13: "multipurpose_supplement.svg",
  chess_item_3_14: "iberia_blade.svg",
  chess_item_3_15: "chess_item_3_15_e_a.svg",
  chess_item_3_16: "retainer_shield.svg",
  chess_item_4_01: "chess_item_4_01_e_a.svg",
  chess_item_4_02: "buzzer.svg",
  chess_item_4_03: "camouflage.svg",
  chess_item_4_04: "kaz_flag.svg",
  chess_item_4_05: "victoria_burn.svg",
  chess_item_4_07: "shield_drone.svg",
  chess_item_4_08: "m3_armor.svg",
  chess_item_4_09: "lethania_drum.svg",
  chess_item_4_10: "kjerag_ice.svg",
  chess_item_4_11: "pocket_watch.svg",
  chess_item_4_12: "expeller_baton.svg",
  chess_item_4_13: "kinetic_hand_crossbow.svg",
  chess_item_4_14: "drainer_beak.svg",
  chess_item_4_15: "chess_item_4_15_e_a.svg",
  chess_item_5_01: "dual_arm.svg",
  chess_item_5_02: "chess_item_5_02_e_a.svg",
  chess_item_5_03: "chess_item_5_03_e_a.svg",
  chess_item_5_04: "doctor_projection.svg",
  chess_item_5_05: "pegasus_helm.svg",
  chess_item_5_06: "chess_item_5_06_e_a.svg",
  chess_item_5_07: "victoria_electric.svg",
  chess_item_5_08: "mercenary_tag.svg",
  chess_item_5_09: "chess_item_5_09_e_a.svg",
  chess_item_5_10: "bottled_reaction.svg",
  chess_item_5_11: "retainer_field.svg",
  chess_item_5_12: "expeller_gas.svg",
  chess_item_6_01: "pegasus_lance.svg",
  chess_item_6_02: "chess_item_6_02_e_a.svg",
  chess_item_6_03: "isomorphism.svg",
  chess_item_6_05: "expeller_gear.svg",
  chess_item_6_06: "retainer_system.svg",
  chess_item_6_07: "kinetic_accelerator.svg",
  chess_item_6_08: "kinetic_crossbow.svg",
  chess_item_6_09: "drainer_heart.svg",
  chess_item_6_10: "drainer_scythe.svg",
  chess_item_6_11: "victoria_ultimate.svg",
  chess_item_6_12: "pegasus_glory.svg",
};
function aegirEquipIcon(eqId) {
  if (!eqId) return "";
  const base = String(eqId).replace(/_e_[ab]$/, "");
  const file = AEGIR_EQUIP_ICON_FILES[base];
  return file ? `./assets/equipment/${file}` : "";
}
function aegirEquipVariantPair(eqId) {
  if (!eqId) return null;
  const base = String(eqId).replace(/_e_[ab]$/, "");
  const baseId = `${base}_e_a`;
  const advancedId = `${base}_e_b`;
  if (AEGIR_EQUIP_MAP.has(baseId) && AEGIR_EQUIP_MAP.has(advancedId)) {
    return { baseId, advancedId };
  }
  return null;
}
function aegirEquipShortDesc(eqId) {
  return aegirShortEquipDesc(AEGIR_EQUIP_MAP.get(eqId));
}
function aegirBuildAllEquipmentOptions() {
  if (_cachedAllEquipOptions) return _cachedAllEquipOptions;
  const featuredSet = new Set(AEGIR_FEATURED_EQUIP_IDS);
  const toOption = (eq, group) => {
    const label = aegirEquipLabel(eq.id);
    const bondName = eq.grantsBond ? (AEGIR_BOND_MAP.get(eq.grantsBond)?.name || "") : "";
    const search = `${label} ${eq.name} ${bondName} ${eq.description || ""} ${eq.tier}阶`;
    const icon = aegirEquipIcon(eq.id);
    return [eq.id, label, group, search, icon];
  };

  const opts = [["", "无装备", ""]];
  for (const id of AEGIR_FEATURED_EQUIP_IDS) {
    const eq = AEGIR_EQUIP_MAP.get(id);
    if (eq) opts.push(toOption(eq, "转职 / 常用输出"));
  }
  const rest = GAME_DATA.equipment
    .filter((eq) => !featuredSet.has(eq.id))
    .slice()
    .sort((a, b) => (b.tier - a.tier) || a.name.localeCompare(b.name, "zh-CN") || a.id.localeCompare(b.id));
  for (const eq of rest) {
    const group = AEGIR_TIER_NAMES[eq.tier] || `${eq.tier}阶装备`;
    opts.push(toOption(eq, group));
  }
  _cachedAllEquipOptions = opts;
  return opts;
}
function aegirToggleTransfer(equipmentList, bondId, eliteEquip = false) {
  const cur = Array.isArray(equipmentList) ? [...equipmentList] : [];
  const grantInfo = AEGIR_BOND_GRANT_EQUIPS.get(bondId);
  if (!grantInfo) return cur;

  const hasIso = cur.includes(AEGIR_ISOMORPHISM_ID);
  const existingGrantIdx = cur.findIndex((id) => AEGIR_EQUIP_MAP.get(id)?.grantsBond === bondId);
  if (hasIso && existingGrantIdx >= 0) {
    // Remove transfer
    return cur.filter((id) => id !== AEGIR_ISOMORPHISM_ID && id !== cur[existingGrantIdx]);
  }
  const chosenGrant = (eliteEquip && grantInfo.elite) || grantInfo.normal || grantInfo.all[0];
  return [AEGIR_ISOMORPHISM_ID, chosenGrant];
}
function aegirDefaultModuleFor(opId, quality = "elite") {
  const op = aegirGetOperator(opId);
  const st = aegirGetOpStats(opId);
  if (!op || !st) return { moduleCode: null, moduleLevel: 0 };
  const maxLv = getMaxModuleLevel(op.tier, quality === "elite" ? "elite" : "normal");
  if (maxLv <= 0 || !st.mods.length) return { moduleCode: null, moduleLevel: 0 };
  const preferred = AEGIR_OPERATOR_META[opId]?.defaultModule;
  const mod = (preferred && st.mods.find((m) => m.code === preferred)) || st.mods[0];
  return { moduleCode: mod.code, moduleLevel: maxLv };
}
function aegirCreateUnit(opId, overrides = {}) {
  const op = aegirGetOperator(opId);
  if (!op) return null;
  const quality = overrides.quality === "initial" ? "initial" : "elite";
  const isConfigurable = AEGIR_CONFIGURABLE_SET.has(opId);
  const defMod = isConfigurable ? aegirDefaultModuleFor(opId, quality) : { moduleCode: null, moduleLevel: 0 };
  return {
    uid: overrides.uid || `u_${opId}_${Math.random().toString(36).slice(2, 7)}`,
    opId,
    quality,
    zone: overrides.zone === "bench" ? "bench" : "board",
    x: Number.isInteger(overrides.x) ? overrides.x : null,
    y: Number.isInteger(overrides.y) ? overrides.y : null,
    facing: Object.prototype.hasOwnProperty.call(AEGIR_DIRECTIONS, overrides.facing) ? overrides.facing : "right",
    cultivate: Object.prototype.hasOwnProperty.call(CULTIVATE_PRESETS, overrides.cultivate) ? overrides.cultivate : "e2_60",
    potential: Number.isInteger(overrides.potential) ? Math.max(1, Math.min(6, overrides.potential)) : 1,
    moduleCode: overrides.moduleCode !== undefined ? overrides.moduleCode : defMod.moduleCode,
    moduleLevel: Number.isInteger(overrides.moduleLevel) ? overrides.moduleLevel : defMod.moduleLevel,
    equipment: Array.isArray(overrides.equipment) ? overrides.equipment.filter((id) => AEGIR_EQUIP_MAP.has(id)).slice(0, 2) : [],
    pinPos: Boolean(overrides.pinPos),
    pinFacing: Boolean(overrides.pinFacing),
    traitAtkScale: typeof overrides.traitAtkScale === "number" && overrides.traitAtkScale > 0 ? overrides.traitAtkScale : 1,
  };
}
function aegirGetHighAtkFeeders() {
  return GAME_DATA.operators
    .filter((op) => !AEGIR_CORE_SET.has(op.id) && OP_STATS[op.id])
    .map((op) => ({
      op,
      eliteAtk: OP_STATS[op.id].elite.atk,
      normalAtk: OP_STATS[op.id].normal.atk,
    }))
    .sort((a, b) => b.eliteAtk - a.eliteAtk);
}


// --- src/aegirEngine.mjs ---
function aegirClampInt(value, min, max, fallback = min) {
  const num = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.trunc(num)));
}
function aegirGetBoardMeta(state) {
  const map = state.mapId ? getBattlefieldMap(state.mapId) : null;
  const cols = map ? map.cols : aegirClampInt(state.boardCols, 2, 8, 5);
  const rows = map ? map.rows : aegirClampInt(state.boardRows, 2, 8, 4);
  const disabledSet = new Set(map ? map.disabledCells : (state.disabledCells || []));
  const highSet = new Set(map ? map.highCells : (state.highCells || []));
  return { map, cols, rows, disabledSet, highSet };
}
function aegirIsCellElevated(boardMeta, x, y) {
  return boardMeta.highSet.has(`${x},${y}`);
}
function aegirCanDeployAt(boardMeta, position, x, y) {
  if (!Number.isInteger(x) || !Number.isInteger(y)) return false;
  if (x < 0 || x >= boardMeta.cols || y < 0 || y >= boardMeta.rows) return false;
  const key = `${x},${y}`;
  if (boardMeta.disabledSet.has(key)) return false;
  if (position === "MELEE" && boardMeta.highSet.has(key)) return false;
  return true;
}
function aegirResolveUnitBonds(op, quality, equipment = []) {
  const stateData = op.states[quality === "initial" ? "initial" : "elite"] || op.states.elite;
  const bonds = new Set(stateData.bonds || []);
  const isoBonds = new Set();
  const hasIso = equipment.includes(AEGIR_ISOMORPHISM_ID);
  if (hasIso) {
    for (const eqId of equipment) {
      const eq = AEGIR_EQUIP_MAP.get(eqId);
      if (eq?.grantsBond) {
        bonds.add(eq.grantsBond);
        isoBonds.add(eq.grantsBond);
      }
    }
  }
  return { bonds, isoBonds };
}

function resolveUnitBaseData(rawUnit, globalCultivate) {
  const op = aegirGetOperator(rawUnit.opId);
  const statsRow = aegirGetOpStats(rawUnit.opId);
  if (!op || !statsRow) return null;

  const quality = rawUnit.quality === "initial" ? "initial" : "elite";
  const statQuality = quality === "elite" ? "elite" : "normal";
  const isCore = AEGIR_CORE_SET.has(op.id);
  const isConfigurable = AEGIR_CONFIGURABLE_SET.has(op.id);
  const cultivate = Object.prototype.hasOwnProperty.call(CULTIVATE_PRESETS, rawUnit.cultivate)
    ? rawUnit.cultivate
    : (Object.prototype.hasOwnProperty.call(CULTIVATE_PRESETS, globalCultivate) ? globalCultivate : "e2_60");
  const potential = isConfigurable ? aegirClampInt(rawUnit.potential, 1, 6, 1) : 1;
  const maxModLv = getMaxModuleLevel(op.tier, statQuality);
  const moduleCode = isConfigurable && maxModLv > 0 ? (rawUnit.moduleCode ?? null) : null;
  const moduleLevel = isConfigurable && moduleCode ? aegirClampInt(rawUnit.moduleLevel, 0, maxModLv, 0) : 0;
  const equipment = Array.isArray(rawUnit.equipment)
    ? rawUnit.equipment.filter((id) => AEGIR_EQUIP_MAP.has(id)).slice(0, 2)
    : [];
  const { bonds, isoBonds } = aegirResolveUnitBonds(op, quality, equipment);
  const computed = computeRegulationStats(op.id, {
    quality: statQuality,
    cultivate,
    potential,
    moduleCode,
    moduleLevel,
  });

  return {
    uid: rawUnit.uid,
    opId: op.id,
    charId: op.charId || op.id,
    name: op.name,
    tier: op.tier,
    position: statsRow.position, // "MELEE" | "RANGED"
    quality,
    statQuality,
    isCore,
    zone: rawUnit.zone === "bench" ? "bench" : "board",
    x: Number.isInteger(rawUnit.x) ? rawUnit.x : null,
    y: Number.isInteger(rawUnit.y) ? rawUnit.y : null,
    facing: Object.prototype.hasOwnProperty.call(AEGIR_DIRECTIONS, rawUnit.facing) ? rawUnit.facing : "right",
    cultivate,
    potential,
    moduleCode,
    moduleLevel,
    equipment,
    pinPos: Boolean(rawUnit.pinPos),
    pinFacing: Boolean(rawUnit.pinFacing),
    traitAtkScale: typeof rawUnit.traitAtkScale === "number" && rawUnit.traitAtkScale > 0 ? rawUnit.traitAtkScale : 1,
    bonds,
    isoBonds,
    computed,
    // Pure bare stats for devour contribution (0% trust, no pot, no mod)
    devourBareAtk: computed.bare.atk,
    devourBlock: computed.bare.block,
    cultivateAtk: computed.cultivate.atk,
    cultivateHp: computed.cultivate.hp,
  };
}

function getDiamondTiles(cx, cy, radius, cols, rows) {
  const set = new Set();
  for (let y = Math.max(0, cy - radius); y <= Math.min(rows - 1, cy + radius); y++) {
    for (let x = Math.max(0, cx - radius); x <= Math.min(cols - 1, cx + radius); x++) {
      if (Math.abs(x - cx) + Math.abs(y - cy) <= radius) {
        set.add(`${x},${y}`);
      }
    }
  }
  return set;
}

function isWithinOrtho4(a, b, includeSelf = true) {
  const dist = Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  return includeSelf ? dist <= 1 : dist === 1;
}

function isWithinCheby8(a, b, includeSelf = true) {
  const dist = Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  return includeSelf ? dist <= 1 : dist === 1;
}

function getLateralCells(unit) {
  // Left & right relative to unit facing (used by 叙拉古正装)
  const dir = AEGIR_DIRECTIONS[unit.facing] || AEGIR_DIRECTIONS.right;
  return [
    `${unit.x - dir.dy},${unit.y + dir.dx}`,
    `${unit.x + dir.dy},${unit.y - dir.dx}`,
  ];
}

function pickFallbackSeabornTile(boardMeta, occupiedKeys, activeUnits, skadi, targetUid) {
  const target = activeUnits.find((u) => u.uid === targetUid)
    || activeUnits.find((u) => u.opId === AEGIR_CLEMNT_ID)
    || null;
  let bestCell = null;
  let bestScore = -Infinity;

  for (let y = 0; y < boardMeta.rows; y++) {
    for (let x = 0; x < boardMeta.cols; x++) {
      const cellKey = `${x},${y}`;
      if (boardMeta.disabledSet.has(cellKey) || occupiedKeys.has(cellKey)) continue;

      let score = 0;
      if (target && target.uid !== skadi.uid) {
        const distToTarget = aegirSeabornDistance(x, y, target);
        score += distToTarget === 1 ? 10000 : -distToTarget * 100;
      }
      for (const u of activeUnits) {
        if (u.uid === skadi.uid) continue;
        const inSkadi = Math.abs(u.x - skadi.x) + Math.abs(u.y - skadi.y) <= AEGIR_BARD_RADIUS;
        const inSeaborn = aegirSeabornDistance(x, y, u) === 1;
        if (inSeaborn) score += inSkadi ? 1 : 25;
      }
      score -= x * 1e-4 + y * 1e-5;
      if (score > bestScore) {
        bestScore = score;
        bestCell = { x, y };
      }
    }
  }
  return bestCell;
}

const CLEMNT_DPS_CACHE = new Map();
const CLEMNT_DPS_CACHE_MAX = 1024;

/**
 * Compute Clemnt's DPS against the blank dummy target (0 DEF / 0 RES / 0 ElemRES)
 */
function computeAegirClemntDps(sim) {
  if (!sim) return null;
  if (sim._clemntDpsComputed) return sim._clemntDpsResult;

  const clemntUnit = sim.activeUnits.find((u) => u.opId === AEGIR_CLEMNT_ID) || null;
  if (!clemntUnit) {
    sim._clemntDpsComputed = true;
    sim._clemntDpsResult = null;
    return null;
  }
  const report = sim.finalReports.get(clemntUnit.uid);
  if (!report) {
    sim._clemntDpsComputed = true;
    sim._clemntDpsResult = null;
    return null;
  }

  const stage = clemntUnit.quality === "elite" ? 1 : 0;
  const potential = clemntUnit.potential || 1;
  const growth = Math.round((clemntUnit.cultivateAtk - 1) * 100);

  const loadout = [];
  let unmodeledEquipAtkPct = 0;
  let unmodeledEquipAspd = 0;
  for (const eqId of clemntUnit.equipment || []) {
    const mapped = DPS_MODEL_EQUIPMENT_BY_GAME_ID.get(eqId);
    if (mapped) {
      loadout.push(mapped.id);
    } else {
      const es = aegirGetEquipStats(eqId, { activeBondCount: sim.activeBondCount });
      // 汲取者之镰在技能期间攻/速效果翻倍
      const skillMult = eqId === "chess_item_6_10_e_a" ? 2 : 1;
      unmodeledEquipAtkPct += es.atkPct * skillMult;
      unmodeledEquipAspd += es.aspd * skillMult;
    }
  }

  // Detect Victoria hammers carried by other active allies for 终极维式重锤 inheritance
  const hammerFlagMap = {
    burning: "otherBurning",
    speed: "otherSpeed",
    shock: "otherShock",
    sturdy: "otherSturdy",
    tremor: "otherTremor",
  };
  const allyHammerFlags = {};
  for (const ally of sim.activeUnits) {
    if (ally.uid === clemntUnit.uid) continue;
    for (const eqId of ally.equipment || []) {
      const flag = hammerFlagMap[DPS_MODEL_EQUIPMENT_BY_GAME_ID.get(eqId)?.hammer];
      if (flag) allyHammerFlags[flag] = true;
    }
  }
  const allyHammerKey = Object.keys(allyHammerFlags).sort().join(",");

  const extraAtkPct = (
    (report.ulpiaAtkPct || 0) +
    (report.strategyAtkPct || 0) +
    unmodeledEquipAtkPct
  ) * 100;
  const extraSpeed =
    (report.underflowAspdReceived || 0) +
    (report.lateralAspd || 0) +
    (report.strategyAspd || 0) +
    unmodeledEquipAspd;

  const bs = sim.bondStatus;
  const cacheKey = [
    stage,
    potential,
    growth,
    sim.egirActive ? 1 : 0,
    sim.egirCount,
    sim.egirStacks,
    sim.skillfulActive ? 1 : 0,
    bs.skillfulShip.count,
    sim.skillfulStacks,
    report.hasSkillful ? 1 : 0,
    sim.steadActive ? 1 : 0,
    bs.steadShip.count,
    sim.steadStacks,
    bs.raidShip.active ? 1 : 0,
    bs.raidShip.count,
    sim.raidStacks,
    bs.kjeragShip.count, sim.kjeragStacks, sim.cold,
    bs.victoriaShip.count, sim.victoriaStacks,
    bs.suntShip.active ? 1 : 0,
    bs.suntShip.count,
    bs.soloShip.active ? 1 : 0,
    bs.soloShip.count,
    bs.maniShip.active ? 1 : 0,
    bs.emptyShip.active ? 1 : 0,
    bs.emptyShip.count,
    loadout.join("+"),
    allyHammerKey,
    Math.round(report.devourFinalAtk * 10),
    Math.round(report.inspireReceived * 10),
    Math.round(extraAtkPct * 100),
    Math.round(extraSpeed * 10),
  ].join("|");

  if (CLEMNT_DPS_CACHE.has(cacheKey)) {
    const cached = CLEMNT_DPS_CACHE.get(cacheKey);
    sim._clemntDpsComputed = true;
    sim._clemntDpsResult = cached;
    return cached;
  }

  const pacts = {
    kjeragShip: { enabled: bs.kjeragShip.active, count: bs.kjeragShip.count, layers: sim.kjeragStacks },
    victoriaShip: { enabled: bs.victoriaShip.active, count: bs.victoriaShip.count, layers: sim.victoriaStacks },
    egirShip: { enabled: sim.egirActive, count: sim.egirCount, layers: sim.egirStacks },
    skillfulShip: { enabled: sim.skillfulActive, count: bs.skillfulShip.count, layers: sim.skillfulStacks },
    steadShip: { enabled: sim.steadActive, count: bs.steadShip.count, layers: sim.steadStacks },
    raidShip: { enabled: bs.raidShip.active, count: bs.raidShip.count, layers: sim.raidStacks },
    suntShip: { enabled: bs.suntShip.active, count: bs.suntShip.count, layers: 0 },
    soloShip: { enabled: bs.soloShip.active, count: bs.soloShip.count, layers: 0 },
    maniShip: { enabled: bs.maniShip.active, count: bs.maniShip.count, layers: 0 },
    emptyShip: { enabled: bs.emptyShip.active, count: bs.emptyShip.count, layers: 0 },
  };

  const cfg = {
    stage,
    potential,
    growth,
    cold: sim.cold,
    pacts,
    loadout,
    options: {
      swallowedAtk: report.devourFinalAtk,
      flatAtk: report.inspireReceived,
      atkPct: extraAtkPct,
      speed: extraSpeed,
      nearSkillful: report.hasSkillful,
      ...allyHammerFlags,
    },
  };

  const res = calculateDps(cfg);
  const summary = res
    ? {
        dps: res.peak?.dps ?? res.dps ?? 0,
        damage: res.peak?.damage ?? res.damage ?? 0,
        seconds: res.peak?.seconds ?? res.seconds ?? 35,
        label: res.peak?.label ?? "技能期间 DPS",
        attackPanel: res.attackPanel ?? report.effectiveTotalAtk,
        effectiveSpeed: res.effectiveSpeed ?? report.effectiveAspd,
        breaks: res.breaks ?? 0,
        notes: res.notes || [],
      }
    : null;

  if (CLEMNT_DPS_CACHE.size >= CLEMNT_DPS_CACHE_MAX) {
    CLEMNT_DPS_CACHE.clear();
  }
  CLEMNT_DPS_CACHE.set(cacheKey, summary);
  sim._clemntDpsComputed = true;
  sim._clemntDpsResult = summary;
  return summary;
}

/**
 * Deterministic 4-phase Aegir Combat & Positioning Simulation Engine.
 * Complexity: O(N^2) with N <= 9 (microseconds per evaluation).
 */
const abyssalHunters = new Set([
  AEGIR_GHOST_ID, AEGIR_GHOST2_ID, AEGIR_SKADI_ID,
  AEGIR_CUTTLE_ID, AEGIR_GLADY_ID, AEGIR_ULPIA_ID,
]);
function simulateAegir(rawState) {
  const boardMeta = aegirGetBoardMeta(rawState || {});
  const { cols, rows } = boardMeta;
  const maxPopulation = aegirClampInt(rawState?.maxPopulation, 1, AEGIR_MAX_POPULATION, AEGIR_MAX_POPULATION);
  const egirStacks = aegirClampInt(rawState?.egirStacks, 0, AEGIR_MAX_STACKS, 120);
  const skillfulStacks = aegirClampInt(rawState?.skillfulStacks, 0, AEGIR_MAX_STACKS, 40);
  const deputStacks = aegirClampInt(rawState?.deputStacks, 0, AEGIR_MAX_STACKS, 0);
  const steadStacks = aegirClampInt(rawState?.steadStacks, 0, AEGIR_MAX_STACKS, 0);
  const raidStacks = aegirClampInt(rawState?.raidStacks, 0, AEGIR_MAX_STACKS, 0);
  const kjeragStacks = aegirClampInt(rawState?.kjeragStacks, 0, 999, 0);
  const victoriaStacks = aegirClampInt(rawState?.victoriaStacks, 0, 999, 0);
  const cold = rawState?.cold === "none" ? "none" : "cold";
  const strategyId = AEGIR_STRATEGY_MAP.has(rawState?.strategyId) ? rawState.strategyId : "";
  const cetsyrSkill = rawState?.cetsyrSkill === "s3" ? "s3" : "s2";
  const skadiSkill = rawState?.skadiSkill === "s3" ? "s3" : "s2";
  const globalCultivate = Object.prototype.hasOwnProperty.call(CULTIVATE_PRESETS, rawState?.globalCultivate)
    ? rawState.globalCultivate
    : "e2_60";
  const seabornCfg = rawState?.seaborn || {};
  const seabornX = Number.isInteger(seabornCfg.x) ? seabornCfg.x : null;
  const seabornY = Number.isInteger(seabornCfg.y) ? seabornCfg.y : null;

  const warnings = [];
  const allUnits = [];
  const boardUnits = [];
  const unplacedBoardUnits = [];
  const benchUnits = [];
  const cellMap = new Map();

  for (const rawUnit of rawState?.units || []) {
    const resolved = resolveUnitBaseData(rawUnit, globalCultivate);
    if (!resolved) continue;
    allUnits.push(resolved);
    if (resolved.zone === "bench") {
      benchUnits.push(resolved);
    } else if (resolved.x !== null && resolved.y !== null) {
      const key = `${resolved.x},${resolved.y}`;
      if (!aegirCanDeployAt(boardMeta, resolved.position, resolved.x, resolved.y)) {
        warnings.push(`${resolved.name} 位于不可部署或地形不合法格子 (${resolved.x},${resolved.y})`);
        unplacedBoardUnits.push(resolved);
        continue;
      }
      if (cellMap.has(key)) {
        warnings.push(`坐标 (${resolved.x},${resolved.y}) 存在重叠干员`);
        unplacedBoardUnits.push(resolved);
        continue;
      }
      cellMap.set(key, resolved);
      boardUnits.push(resolved);
    } else {
      unplacedBoardUnits.push(resolved);
    }
  }

  if (boardUnits.length > maxPopulation) {
    warnings.push(`在场人数 ${boardUnits.length} 超过当前人口上限 ${maxPopulation} 人`);
  }

  // --- Resolve Initial Board Bond Activations ---
  const harmonyActive = boardUnits.some((u) => u.bonds.has("maniShip"));
  const eliteBoardCount = boardUnits.filter((u) => u.quality === "elite").length;

  const bondStatus = {};
  let activeBondCount = 0;
  for (const bond of GAME_DATA.bonds) {
    const pool = bond.condition === "BOARD_AND_DECK" ? [...boardUnits, ...benchUnits] : boardUnits;
    const matched = pool.filter((u) => u.bonds.has(bond.id));
    const distinctCount = bond.id === "suntShip"
      ? eliteBoardCount
      : new Set(matched.map((u) => u.charId)).size;
    const harmonyBonus = bond.category === "core" && harmonyActive && distinctCount > 0 ? 1 : 0;
    const count = distinctCount + harmonyBonus;
    const active = bond.id === "soloShip" ? count === 1 : count >= bond.minimum;
    bondStatus[bond.id] = {
      id: bond.id,
      name: bond.name,
      category: bond.category,
      minimum: bond.minimum,
      distinctCount,
      harmonyBonus,
      count,
      active,
    };
    if (active) activeBondCount += 1;
  }

  const egirCount = bondStatus.egirShip.count;
  const egirActive = bondStatus.egirShip.active;
  const egirSixActive = egirCount >= 6;
  const skillfulActive = bondStatus.skillfulShip.active;
  const steadActive = bondStatus.steadShip.active;
  const suntActive = bondStatus.suntShip.active;
  const soloActive = bondStatus.soloShip.active;
  const raidActive = bondStatus.raidShip.active;

  for (const u of boardUnits) {
    u.isAegir = u.bonds.has("egirShip") || (egirActive && u.bonds.has("maniShip"));
    u.deployOrder = null;
  }
  for (const b of benchUnits) {
    b.isAegir = b.bonds.has("egirShip");
    b.deployOrder = null;
  }

  // =========================================================================
  // PHASE A: Devour Marking & Pure Bare ATK Calculation (5 Theorems Unified)
  // =========================================================================
  const sortedAegirActors = egirActive
    ? boardUnits.filter((u) => u.isAegir).sort((a, b) => a.x - b.x || a.y - b.y)
    : [];
  sortedAegirActors.forEach((actor, idx) => {
    actor.deployOrder = idx + 1;
  });

  const markSources = new Map(boardUnits.map((u) => [u.uid, []]));
  const swallowedBy = new Map(boardUnits.map((u) => [u.uid, []]));
  const devourEdges = [];
  const markEvents = [];

  function getFrontUnit(unit) {
    const dir = AEGIR_DIRECTIONS[unit.facing];
    if (!dir) return null;
    return cellMap.get(`${unit.x + dir.dx},${unit.y + dir.dy}`) || null;
  }

  for (const actor of sortedAegirActors) {
    let cur = getFrontUnit(actor);
    let prev = actor;
    while (cur) {
      if (cur.uid === actor.uid) break;
      if (markSources.get(cur.uid).includes(actor.uid)) break;
      if (markSources.get(actor.uid).includes(cur.uid)) break;

      markSources.get(cur.uid).push(actor.uid);
      swallowedBy.get(actor.uid).push(cur.uid);
      markEvents.push({
        seq: markEvents.length + 1,
        actorUid: actor.uid,
        targetUid: cur.uid,
      });
      devourEdges.push({
        actorUid: actor.uid,
        fromUid: prev.uid,
        toUid: cur.uid,
      });
      if (!cur.isAegir) break;
      prev = cur;
      cur = getFrontUnit(cur);
    }
  }

  const unitByUid = new Map(allUnits.map((u) => [u.uid, u]));
  let devourStacksGained = 0;

  for (const u of boardUnits) {
    const victims = swallowedBy.get(u.uid) || [];
    const rawSwallowedAtk = victims.reduce((sum, vid) => sum + unitByUid.get(vid).devourBareAtk, 0);
    const rawSwallowedBlock = victims.reduce((sum, vid) => sum + unitByUid.get(vid).devourBlock, 0);
    const phaseADevourAtk = rawSwallowedAtk * u.cultivateAtk * u.traitAtkScale;

    u.swallowedUids = victims;
    u.markedByUids = markSources.get(u.uid) || [];
    u.rawSwallowedAtk = rawSwallowedAtk;
    u.rawSwallowedBlock = rawSwallowedBlock;
    u.phaseADevourAtk = phaseADevourAtk;
    u.phaseADevourBlock = rawSwallowedBlock;
    if (u.markedByUids.length > 0) {
      devourStacksGained += u.tier;
    }
  }

  // =========================================================================
  // Phase B uses one battle-start snapshot for every mark, including lethal hits.
  // =========================================================================
  const amiyaBonus = strategyId === "band_amiya"
    ? (activeBondCount >= 5 ? 0.40 : activeBondCount === 4 ? 0.30 : activeBondCount === 3 ? 0.20 : 0)
    : 0;
  const ioletaBonus = strategyId === "band_ioleta" ? 0.10 * eliteBoardCount : 0;

  const supportDef = bondStatus.deputShip.active ? .15 + .012 * deputStacks : 0;
  const damageScale = bondStatus.emptyShip.active ? .8 : 1;
  // Only elite Specter the Unchained has the second talent. Copies do not stack.
  let hunterHp = 0;
  for (const u of boardUnits) {
    if (u.opId === AEGIR_GHOST2_ID && u.quality === "elite") {
      hunterHp = Math.max(hunterHp, u.potential >= 5 ? .23 : .20);
    }
  }

  function computeUnitMaxHp(u, frontEmpty) {
    const hpSources = [];
    let defPct = supportDef;
    if (u.opId === AEGIR_GHOST_ID) hpSources.push({ label: "幽灵鲨天赋", value: u.potential >= 5 ? .12 : .10 });
    if (hunterHp && abyssalHunters.has(u.opId)) hpSources.push({ label: "归溟幽灵鲨天赋", value: hunterHp });
    if (u.opId === AEGIR_PITH_ID) hpSources.push({ label: "优等生特质", value: u.quality === "elite" ? .4 : .2 });
    const egirHpPct = egirActive && u.isAegir ? 0.35 + 0.01 * egirStacks : 0;
    if (egirHpPct > 0) hpSources.push({ label: `阿戈尔(${egirStacks}层)`, value: egirHpPct });

    const steadHpPct = steadActive ? 0.25 + 0.012 * steadStacks : 0;
    if (steadHpPct > 0) hpSources.push({ label: `坚守(${steadStacks}层)`, value: steadHpPct });

    if (soloActive && u.bonds.has("soloShip")) {
      hpSources.push({ label: "独行", value: 0.60 });
    }
    if (amiyaBonus > 0) {
      hpSources.push({ label: `阿米娅策略(${activeBondCount}盟约)`, value: amiyaBonus });
    }
    if (ioletaBonus > 0 && u.quality === "elite") {
      hpSources.push({ label: `统御号令(${eliteBoardCount}精锐)`, value: ioletaBonus });
    }

    for (const eqId of u.equipment) {
      const es = aegirGetEquipStats(eqId, { frontEmpty, activeBondCount });
      defPct += es.defPct;
      if (es.hpPct !== 0) {
        hpSources.push({ label: aegirEquipLabel(eqId), value: es.hpPct });
      }
    }

    const totalHpPct = hpSources.reduce((s, item) => s + item.value, 0);
    // Keep fractional stats through the lethal comparison. Round for display only.
    const { bare, pot, mod, cultivate } = u.computed;
    const baseHp = (bare.hp + pot.hp + mod.hp) * cultivate.hp;
    const defense = (bare.def + pot.def + mod.def) * cultivate.def * (1 + defPct);
    const hitDamage = Math.max(AEGIR_DEVOUR_DAMAGE * .05, AEGIR_DEVOUR_DAMAGE - defense) * damageScale;
    const openingHp = Math.max(1, baseHp * Math.max(.1, 1 + totalHpPct));
    const marks = u.markedByUids?.length ?? 0;
    const firstLifeStacks = marks && egirActive && u.isAegir
      ? Math.max(0, Math.floor(100 * (marks * hitDamage / baseHp - (1 + totalHpPct - egirHpPct) - .35) + 1e-8) + 1)
      : null;
    return { hpSources, totalHpPct, maxHp: Math.round(openingHp), openingHp, defense, hitDamage, firstLifeStacks };
  }

  for (const u of boardUnits) {
    Object.assign(u, computeUnitMaxHp(u, !getFrontUnit(u)));
    u.hpAfterPhaseB = u.openingHp;
    u.hitHistory = [];
    u.moduleRevived = false;
    u.damageTaken = 0;
    u.hitsTaken = 0;
    u.hitsCancelled = 0;
    u.phaseBStatus = "survived";
    u.fallOrder = null;
  }

  let fallCounter = 0;
  for (const ev of markEvents) {
    const target = unitByUid.get(ev.targetUid);
    if (!target) continue;
    if (target.phaseBStatus === "fallen" || target.phaseBStatus === "substitute") {
      target.hitsCancelled += 1;
      continue;
    }
    target.hitsTaken += 1;
    target.damageTaken += target.hitDamage;
    target.hpAfterPhaseB -= target.hitDamage;
    if (target.hpAfterPhaseB <= 1e-8) {
      target.hpAfterPhaseB = 0;
      if (target.opId === AEGIR_SKADI_ID && target.moduleCode === "DRE-Y" &&
          target.computed.moduleLevel > 0 && !target.moduleRevived) {
        // Prevent retreat once. Later simultaneous marks still hit this unit.
        target.moduleRevived = true;
        target.moduleReviveHit = target.hitsTaken;
        target.maxHp = Math.round(target.openingHp * .4);
        target.hpAfterPhaseB = target.openingHp * .4;
      } else if (target.opId === AEGIR_GHOST2_ID) {
        target.phaseBStatus = "substitute";
      } else {
        fallCounter += 1;
        target.phaseBStatus = "fallen";
        target.fallOrder = fallCounter;
      }
    }
    target.hitHistory.push(Math.round(target.hpAfterPhaseB));
  }
  for (const u of boardUnits) {
    u.hpAfterPhaseB = Math.round(u.hpAfterPhaseB);
    u.damageTaken = Math.round(u.damageTaken);
  }

  const totalFallenCount = fallCounter;
  let clementiaFallStacks = 0;
  for (const u of boardUnits) {
    if (u.phaseBStatus === "fallen") {
      u.finalDevourAtk = 0;
      u.finalDevourBlock = 0;
      u.finalStatus = "fallen";
      u.activeOnField = false;
      if (strategyId === "band_clementia" && egirActive && u.isAegir) {
        clementiaFallStacks += u.tier;
      }
    } else if (u.phaseBStatus === "substitute") {
      u.finalDevourAtk = u.phaseADevourAtk;
      u.finalDevourBlock = u.phaseADevourBlock;
      u.finalStatus = "substitute";
      u.activeOnField = true;
    } else {
      u.finalDevourAtk = u.phaseADevourAtk;
      u.finalDevourBlock = u.phaseADevourBlock;
      u.finalStatus = "survived";
      u.activeOnField = true;
    }
  }

  // =========================================================================
  // PHASE C: 6-Aegir Revive OR Gladiia Strategy 【猎人战法】 Bench Swap
  // =========================================================================
  const phaseCEvents = [];
  const summonedUnits = [];
  const usedBenchUids = new Set();
  const benchMeta = benchUnits.map((b, idx) => ({
    uid: b.uid,
    opId: b.opId,
    name: b.name,
    position: b.position,
    isAegir: b.isAegir,
    benchIndex: idx,
    rightRank: null,
    summonedForUid: null,
    summonedAt: null,
  }));

  let aegirBenchRank = 0;
  for (let i = benchUnits.length - 1; i >= 0; i--) {
    if (benchUnits[i].isAegir) {
      aegirBenchRank += 1;
      benchMeta[i].rightRank = aegirBenchRank;
    }
  }

  if (egirSixActive) {
    const fallenAegirs = boardUnits
      .filter((u) => u.phaseBStatus === "fallen" && u.isAegir)
      .sort((a, b) => a.fallOrder - b.fallOrder)
      .slice(0, AEGIR_SIX_TRIGGERS);

    if (strategyId === "band_egir") {
      for (const fallen of fallenAegirs) {
        const elevated = aegirIsCellElevated(boardMeta, fallen.x, fallen.y);
        let chosen = null;
        let chosenIdx = -1;
        for (let i = benchUnits.length - 1; i >= 0; i--) {
          const cand = benchUnits[i];
          if (usedBenchUids.has(cand.uid)) continue;
          if (!cand.isAegir) continue;
          if (elevated && cand.position !== "RANGED") continue;
          chosen = cand;
          chosenIdx = i;
          break;
        }
        if (chosen) {
          usedBenchUids.add(chosen.uid);
          fallen.finalStatus = "replaced";
          fallen.activeOnField = false;
          fallen.replacedByUid = chosen.uid;

          const summonedBase = {
            ...chosen,
            zone: "board",
            x: fallen.x,
            y: fallen.y,
            facing: fallen.facing,
          };
          const summonedFrontEmpty = !getFrontUnit(summonedBase);
          const { hpSources, totalHpPct, maxHp } = computeUnitMaxHp(summonedBase, summonedFrontEmpty);

          const summoned = {
            ...summonedBase,
            swallowedUids: [],
            markedByUids: [],
            rawSwallowedAtk: 0,
            rawSwallowedBlock: 0,
            phaseADevourAtk: 0,
            phaseADevourBlock: 0,
            finalDevourAtk: 0,
            finalDevourBlock: 0,
            hpSources,
            totalHpPct,
            maxHp,
            hpAfterPhaseB: maxHp,
            damageTaken: 0,
            hitsTaken: 0,
            hitsCancelled: 0,
            phaseBStatus: "summoned_from_bench",
            finalStatus: "summoned_from_bench",
            activeOnField: true,
            replacedUid: fallen.uid,
            fallOrder: null,
          };
          summonedUnits.push(summoned);
          unitByUid.set(summoned.uid, summoned);
          benchMeta[chosenIdx].summonedForUid = fallen.uid;
          benchMeta[chosenIdx].summonedAt = { x: fallen.x, y: fallen.y };
          phaseCEvents.push({
            type: "swap",
            fallenUid: fallen.uid,
            fallenName: fallen.name,
            summonedUid: summoned.uid,
            summonedName: summoned.name,
            x: fallen.x,
            y: fallen.y,
            elevated,
          });
        } else {
          fallen.swapMissed = true;
          const terrainLabel = elevated ? "高台（需远程阿戈尔）" : "地面";
          warnings.push(`歌蕾蒂娅换人落空：${fallen.name}(${fallen.x},${fallen.y} ${terrainLabel}) 整备区无合法阿戈尔替补`);
          phaseCEvents.push({
            type: "swap_missed",
            fallenUid: fallen.uid,
            fallenName: fallen.name,
            x: fallen.x,
            y: fallen.y,
            elevated,
          });
        }
      }
    } else {
      for (const fallen of fallenAegirs) {
        fallen.finalStatus = "revived";
        fallen.activeOnField = true;
        fallen.finalDevourAtk = 0;
        fallen.finalDevourBlock = 0;
        phaseCEvents.push({
          type: "revive",
          uid: fallen.uid,
          name: fallen.name,
          x: fallen.x,
          y: fallen.y,
        });
      }
    }
  }

  // Build final active field units
  const activeUnits = [
    ...boardUnits.filter((u) => u.activeOnField),
    ...summonedUnits,
  ];
  const activeByCell = new Map(activeUnits.map((u) => [`${u.x},${u.y}`, u]));

  // =========================================================================
  // PHASE D: Bard Inspire (Skadi Alter + Seaborn & Civilight, Non-Stacking),
  //          Skillful, Traits & Totals
  // =========================================================================

  // 1. Bard Inspire Providers: Skadi Alter (+ Bound Seaborn) & Civilight (魔王 S2/S3)
  // Seaborn MUST be on field if and only if Skadi Alter is active on field!
  // Inspire sources for the same stat never stack (take single maximum); Bards never receive inspire.
  const activeSkadis = activeUnits.filter((u) => u.opId === AEGIR_SKADI2_ID);
  const activeCetsyrs = activeUnits.filter((u) => u.opId === AEGIR_CETSYR_ID);
  const inspireCoverage = new Set();
  const skadiDetails = [];
  const cetsyrDetails = [];
  const inspireProviders = [];
  let resolvedSeaborn = {
    enabled: false,
    x: null,
    y: null,
    valid: false,
    freePlace: true,
    inSkadiRange: false,
    tiles: new Set(),
  };

  const occupiedKeysForSeaborn = new Set([
    ...boardUnits.map((u) => `${u.x},${u.y}`),
    ...summonedUnits.map((u) => `${u.x},${u.y}`),
  ]);

  // Opening counts persist through devour. Harmony grants effects without adding extra members.
  const hammerTypes = new Set();
  for (const u of activeUnits) {
    const benefits = id => bondStatus[id].active && (u.bonds.has(id) || u.bonds.has("maniShip"));
    u.kjeragMultiplier = !benefits("kjeragShip") ? 1 : cold === "cold" ? 1.35 + .01 * kjeragStacks : 1.25;
    u.victoriaMultiplier = benefits("victoriaShip") && u.equipment.length ? 1.25 + .008 * victoriaStacks : 1;
    u.victoriaAtk = 0;
    for (const item of u.equipment) {
      const hammer = DPS_MODEL_EQUIPMENT_BY_GAME_ID.get(item)?.hammer;
      if (hammer) hammerTypes.add(hammer);
      if (u.victoriaMultiplier > 1 && bondStatus.victoriaShip.count >= 6)
        u.victoriaAtk += AEGIR_EQUIP_MAP.get(item)?.quality === "advanced" ? .8 : .4;
    }
  }

  for (let idx = 0; idx < activeSkadis.length; idx++) {
    const skadi = activeSkadis[idx];
    // Only the core pact bonus affects the bard base. Devour stays flat.
    const ownBareCultivatedAtk = skadi.computed.final.atk;
    const skadiInspireBase = ownBareCultivatedAtk * (1 + skadi.victoriaAtk) + skadi.finalDevourAtk;
    const skillCfg = AEGIR_OPERATOR_META[AEGIR_SKADI2_ID].inspireRatios[skadiSkill];
    const ratio = skadi.quality === "elite" ? skillCfg.elite : skillCfg.initial;
    const inspireAmount = skadiInspireBase * ratio;

    const bodyTiles = getDiamondTiles(skadi.x, skadi.y, AEGIR_BARD_RADIUS, cols, rows);
    const unionTiles = new Set(bodyTiles);

    // Seaborn is strictly bound to primary active Skadi Alter:
    // If explicit coordinates are given, validate them; if no coordinates exist yet, auto-place on best empty deployable tile.
    if (idx === 0) {
      let sx = seabornX;
      let sy = seabornY;
      if (sx === null || sy === null) {
        const auto = pickFallbackSeabornTile(boardMeta, occupiedKeysForSeaborn, activeUnits, skadi, rawState?.targetUid);
        if (auto) {
          sx = auto.x;
          sy = auto.y;
        }
      }
      if (sx !== null && sy !== null) {
        const cellKey = `${sx},${sy}`;
        const deployable = sx >= 0 && sx < cols && sy >= 0 && sy < rows && !boardMeta.disabledSet.has(cellKey);
        const occupiedByOp = cellMap.has(cellKey) || activeByCell.has(cellKey);
        const inRange = bodyTiles.has(cellKey);
        const valid = deployable && !occupiedByOp;
        if (valid) {
          const sTiles = new Set();
          for (let y = Math.max(0, sy - 1); y <= Math.min(rows - 1, sy + 1); y++) {
            for (let x = Math.max(0, sx - 1); x <= Math.min(cols - 1, sx + 1); x++) {
              if (x !== sx || y !== sy) sTiles.add(`${x},${y}`);
            }
          }
          for (const t of sTiles) unionTiles.add(t);
          resolvedSeaborn = {
            enabled: true,
            x: sx,
            y: sy,
            valid: true,
            freePlace: true,
            inSkadiRange: inRange,
            tiles: sTiles,
          };
        } else {
          resolvedSeaborn = {
            enabled: true,
            x: sx,
            y: sy,
            valid: false,
            freePlace: true,
            inSkadiRange: inRange,
            tiles: new Set(),
          };
          if (!deployable) {
            warnings.push("海嗣位于不可部署格，已忽略");
          } else if (occupiedByOp) {
            warnings.push("海嗣不可与其他干员重叠，请将海嗣移至空闲可部署格");
          }
        }
      } else {
        resolvedSeaborn = {
          enabled: true,
          x: null,
          y: null,
          valid: false,
          freePlace: true,
          inSkadiRange: false,
          tiles: new Set(),
        };
      }
    }

    for (const t of unionTiles) inspireCoverage.add(t);
    const detail = {
      kind: "skadi2",
      uid: skadi.uid,
      name: skadi.name,
      x: skadi.x,
      y: skadi.y,
      finalStatus: skadi.finalStatus,
      skill: skadiSkill,
      skillLabel: skillCfg.label,
      ratio,
      ownBareCultivatedAtk,
      victoriaAtk: skadi.victoriaAtk,
      devourAtk: skadi.finalDevourAtk,
      inspireBase: skadiInspireBase,
      inspireAmount,
      bodyTiles,
      unionTiles,
    };
    skadiDetails.push(detail);
    inspireProviders.push(detail);
  }

  for (const cetsyr of activeCetsyrs) {
    const ownBareCultivatedAtk = cetsyr.computed.final.atk;
    const hpSkill = cetsyrSkill === "s3";
    const cetsyrInspireBase = hpSkill ? cetsyr.maxHp : ownBareCultivatedAtk * (1 + cetsyr.victoriaAtk) + cetsyr.finalDevourAtk;
    const skillCfg = AEGIR_OPERATOR_META[AEGIR_CETSYR_ID].inspireRatios[cetsyrSkill];
    const ratio = cetsyr.quality === "elite" ? skillCfg.elite : skillCfg.initial;
    const inspireAmount = cetsyrInspireBase * ratio;
    const bodyTiles = getDiamondTiles(cetsyr.x, cetsyr.y, AEGIR_BARD_RADIUS, cols, rows);
    // S3 adds the eight (±1, ±2) and (±2, ±1) tiles to the S2 diamond.
    if (hpSkill) {
      for (const dx of [-2, -1, 1, 2]) {
        for (const dy of [-2, -1, 1, 2]) {
          const x = cetsyr.x + dx, y = cetsyr.y + dy;
          if (Math.abs(dx) !== Math.abs(dy) && x >= 0 && x < cols && y >= 0 && y < rows) bodyTiles.add(`${x},${y}`);
        }
      }
    }
    for (const t of bodyTiles) inspireCoverage.add(t);
    const detail = {
      kind: "cetsyr",
      uid: cetsyr.uid,
      name: cetsyr.name,
      x: cetsyr.x,
      y: cetsyr.y,
      finalStatus: cetsyr.finalStatus,
      skill: cetsyrSkill,
      inspireStat: hpSkill ? "hp" : "atk",
      skillLabel: skillCfg.label,
      ratio,
      ownBareCultivatedAtk,
      victoriaAtk: cetsyr.victoriaAtk,
      devourAtk: cetsyr.finalDevourAtk,
      inspireBase: cetsyrInspireBase,
      inspireAmount,
      bodyTiles,
      unionTiles: bodyTiles,
    };
    cetsyrDetails.push(detail);
    inspireProviders.push(detail);
  }

  // 2. Skillful Coverage (Official formula: base 10 + 1*stacks ASPD; 4-tile <40 stacks, 8-tile >=40 stacks)
  // 灵巧效果为战斗开始时施加的脱手增益，灵巧干员被吞噬击倒后依然生效（含整备区换上场的灵巧干员）
  const skillfulRadiusMode = skillfulStacks >= 40 ? 8 : 4;
  const skillfulAspdBonus = skillfulActive ? 10 + skillfulStacks : 0;
  const skillfulProviders = [...boardUnits, ...summonedUnits].filter((u) => u.bonds.has("skillfulShip"));
  const skillfulCoverage = new Set();
  if (skillfulActive) {
    for (const p of skillfulProviders) {
      for (let y = Math.max(0, p.y - 1); y <= Math.min(rows - 1, p.y + 1); y++) {
        for (let x = Math.max(0, p.x - 1); x <= Math.min(cols - 1, p.x + 1); x++) {
          const ok = skillfulRadiusMode === 8
            ? Math.max(Math.abs(x - p.x), Math.abs(y - p.y)) <= 1
            : Math.abs(x - p.x) + Math.abs(y - p.y) <= 1;
          if (ok) skillfulCoverage.add(`${x},${y}`);
        }
      }
    }
  }

  // 3. Aegir Adjacent Traits (Ulpianus ATK%, Underflow ASPD, Specter Alter SP)
  const activeUlpias = activeUnits.filter((u) => u.opId === AEGIR_ULPIA_ID);
  const activeUdflows = activeUnits.filter((u) => u.opId === AEGIR_UDFLOW_ID);
  const triggeredGhost2s = boardUnits.filter(
    (u) => u.opId === AEGIR_GHOST2_ID && (u.phaseBStatus === "substitute" || u.phaseBStatus === "fallen")
  );
  const effectiveEgirStacks = egirActive ? egirStacks : 0;

  // Lateral ASPD aura from 叙拉古正装 on active units
  const lateralAspdByCell = new Map();
  for (const u of activeUnits) {
    let sideBonus = 0;
    for (const eqId of u.equipment) {
      sideBonus += aegirGetEquipStats(eqId).sideAspd;
    }
    if (sideBonus > 0) {
      for (const cellKey of getLateralCells(u)) {
        lateralAspdByCell.set(cellKey, (lateralAspdByCell.get(cellKey) || 0) + sideBonus);
      }
    }
  }

  // 4. Final Panel Summary for every unit
  const qalaisaBonus = strategyId === "band_qalaisa" ? Math.min(2.0, totalFallenCount * 0.2) : 0;
  const chenAtkBonus = strategyId === "band_weakness" ? 0.16 : 0;
  const chenAspdBonus = strategyId === "band_weakness" ? 16 : 0;

  const finalReports = new Map();
  let teamTotalEffectiveAtk = 0;

  for (const u of activeUnits) {
    const { bare, pot, mod } = u.computed;
    const basePanelAtk = u.computed.final.atk;
    const atkPctSources = [];
    if (u.opId === AEGIR_PITH_ID) atkPctSources.push({ label: "优等生特质", value: u.quality === "elite" ? .4 : .2 });
    if (u.victoriaAtk) atkPctSources.push({ label: "六维多利亚", value: u.victoriaAtk });
    let strategyAtkPct = 0;

    if (suntActive && u.quality === "elite") {
      atkPctSources.push({ label: "绝技(精锐)", value: 0.30 });
    }
    if (soloActive && u.bonds.has("soloShip")) {
      atkPctSources.push({ label: "独行", value: 0.60 });
    }
    if (amiyaBonus > 0) {
      strategyAtkPct += amiyaBonus;
      atkPctSources.push({ label: `阿米娅策略(${activeBondCount}盟约)`, value: amiyaBonus });
    }
    if (ioletaBonus > 0 && u.quality === "elite") {
      strategyAtkPct += ioletaBonus;
      atkPctSources.push({ label: `统御号令(${eliteBoardCount}精锐)`, value: ioletaBonus });
    }
    if (chenAtkBonus > 0 && u.quality === "elite") {
      strategyAtkPct += chenAtkBonus;
      atkPctSources.push({ label: "以己之长(精锐)", value: chenAtkBonus });
    }
    if (qalaisaBonus > 0) {
      strategyAtkPct += qalaisaBonus;
      atkPctSources.push({ label: `食腐之蝶(${totalFallenCount}倒地)`, value: qalaisaBonus });
    }

    let ulpiaAtkPct = 0;
    for (const ulp of activeUlpias) {
      if (isWithinOrtho4(ulp, u, true)) {
        const div = ulp.quality === "elite" ? 10 : 20;
        const pct = Math.floor(effectiveEgirStacks / div) * 0.01;
        if (pct > 0) {
          ulpiaAtkPct += pct;
          atkPctSources.push({ label: `乌尔比安(${Math.round(pct * 100)}%)`, value: pct });
        }
      }
    }

    let equipAtkPct = 0;
    let equipAspd = 0;
    let equipBlock = 0;
    for (const eqId of u.equipment) {
      const es = aegirGetEquipStats(eqId, { activeBondCount });
      const ultimate = DPS_MODEL_EQUIPMENT_BY_GAME_ID.get(eqId)?.ultimateAtk;
      if (ultimate) {
        es.atkPct += ultimate * hammerTypes.size;
        if (hammerTypes.has("speed")) es.aspd += 30;
      }
      if (es.atkPct !== 0) {
        equipAtkPct += es.atkPct;
        atkPctSources.push({ label: aegirEquipLabel(eqId), value: es.atkPct });
      }
      equipAspd += es.aspd;
      equipBlock += es.block;
    }

    const totalAtkPct = atkPctSources.reduce((sum, s) => sum + s.value, 0);
    const ownPanelAtk = basePanelAtk * (1 + totalAtkPct);

    // Inspire: take the single highest Bard source (Skadi Alter / Civilight) covering u.
    // Skill bonuses apply after devour. Keep phase B health separate from combat health.
    let hpInspireReceived = 0;
    let hpInspireSourceUid = null;
    let inspireReceived = 0;
    let inspireSourceUid = null;
    let inspireSourceName = null;
    let inspireSourceKind = null;
    let inspireOverlapCount = 0;
    const uKey = `${u.x},${u.y}`;
    if (!AEGIR_BARD_SET.has(u.opId)) {
      for (const provider of inspireProviders) {
        if (provider.uid === u.uid) continue;
        if (provider.unionTiles.has(uKey)) {
          if (provider.inspireStat === "hp") {
            if (provider.inspireAmount > hpInspireReceived) {
              hpInspireReceived = provider.inspireAmount;
              hpInspireSourceUid = provider.uid;
            }
            continue;
          }
          inspireOverlapCount += 1;
          if (provider.inspireAmount > inspireReceived) {
            inspireReceived = provider.inspireAmount;
            inspireSourceUid = provider.uid;
            inspireSourceName = provider.name;
            inspireSourceKind = provider.kind;
          }
        }
      }
    }

    // Skillful ASPD
    const hasSkillful = skillfulActive && (u.bonds.has("skillfulShip") || skillfulCoverage.has(uKey));
    const skillfulAspdReceived = hasSkillful ? skillfulAspdBonus : 0;

    // Underflow ASPD
    let underflowAspdReceived = 0;
    for (const udf of activeUdflows) {
      if (isWithinOrtho4(udf, u, true)) {
        const div = udf.quality === "elite" ? 10 : 20;
        underflowAspdReceived += Math.floor(effectiveEgirStacks / div);
      }
    }

    // Specter Alter SP recovery (surrounding 8 tiles, excluding self, Aegir only)
    let ghost2SpBonus = 0;
    if (u.isAegir) {
      for (const g2 of triggeredGhost2s) {
        if (g2.uid !== u.uid && isWithinCheby8(g2, u, false)) {
          ghost2SpBonus += g2.quality === "elite" ? 10 : 5;
        }
      }
    }

    const lateralAspd = lateralAspdByCell.get(uKey) || 0;
    const raidAspd = raidActive && raidStacks >= 50 ? 50 : 0;
    const strategyAspd = (chenAspdBonus > 0 && u.quality === "elite") ? chenAspdBonus : 0;

    const totalAspdBonus =
      (pot.aspd || 0) +
      (mod.aspd || 0) +
      equipAspd +
      lateralAspd +
      skillfulAspdReceived +
      underflowAspdReceived +
      raidAspd +
      strategyAspd;

    const effectiveAspd = Math.max(20, Math.min(600, 100 + totalAspdBonus));
    const effectiveTotalAtk = ownPanelAtk + u.finalDevourAtk + inspireReceived;
    const finalBlock = Math.max(0, bare.block + (pot.block || 0) + (mod.block || 0) + equipBlock + u.finalDevourBlock);
    const efficiencyScore = effectiveTotalAtk * effectiveAspd / 100;
    const clemntWaterRecoveryPct = u.opId === AEGIR_CLEMNT_ID
      ? Math.floor(effectiveEgirStacks / (u.quality === "elite" ? 10 : 20))
      : 0;

    teamTotalEffectiveAtk += effectiveTotalAtk;

    const devourBreakdown = (u.swallowedUids || []).map((vid) => {
      const v = unitByUid.get(vid);
      return {
        uid: v.uid,
        opId: v.opId,
        name: v.name,
        tier: v.tier,
        bareAtk: v.devourBareAtk,
        contributedAtk: v.devourBareAtk * u.cultivateAtk * u.traitAtkScale,
        block: v.devourBlock,
      };
    });

    finalReports.set(u.uid, {
      uid: u.uid,
      opId: u.opId,
      name: u.name,
      tier: u.tier,
      position: u.position,
      quality: u.quality,
      x: u.x,
      y: u.y,
      facing: u.facing,
      isAegir: u.isAegir,
      deployOrder: u.deployOrder,
      finalStatus: u.finalStatus,
      activeOnField: true,
      maxHp: u.maxHp,
      effectiveMaxHp: u.maxHp + hpInspireReceived,
      hpInspireReceived,
      hpInspireSourceUid,
      hpAfterPhaseB: u.hpAfterPhaseB,
      damageTaken: u.damageTaken,
      hitsTaken: u.hitsTaken,
      kjeragMultiplier: u.kjeragMultiplier, victoriaMultiplier: u.victoriaMultiplier,
      basePanelAtk,
      atkPctSources,
      totalAtkPct,
      strategyAtkPct,
      ownPanelAtk,
      phaseADevourAtk: u.phaseADevourAtk,
      devourFinalAtk: u.finalDevourAtk,
      devourBreakdown,
      inspireReceived,
      inspireSourceUid,
      inspireSourceName,
      inspireSourceKind,
      inspireOverlapCount,
      effectiveTotalAtk,
      finalBlock,
      hasSkillful,
      skillfulAspdReceived,
      underflowAspdReceived,
      ulpiaAtkPct,
      ghost2SpBonus,
      equipAspd,
      lateralAspd,
      strategyAspd,
      raidAspd,
      totalAspdBonus,
      effectiveAspd,
      efficiencyScore,
      clemntWaterRecoveryPct,
    });
  }

  // Resolve target carry (default: requested targetUid -> Clemnt on board -> highest effectiveTotalAtk)
  let targetUid = rawState?.targetUid || "";
  if (!targetUid || (!unitByUid.has(targetUid) && !finalReports.has(targetUid))) {
    const clemnt = activeUnits.find((u) => u.opId === AEGIR_CLEMNT_ID)
      || boardUnits.find((u) => u.opId === AEGIR_CLEMNT_ID);
    if (clemnt) {
      targetUid = clemnt.uid;
    } else if (activeUnits.length > 0) {
      let best = activeUnits[0];
      for (const u of activeUnits) {
        if ((finalReports.get(u.uid)?.effectiveTotalAtk || 0) > (finalReports.get(best.uid)?.effectiveTotalAtk || 0)) {
          best = u;
        }
      }
      targetUid = best.uid;
    } else {
      targetUid = "";
    }
  }

  const targetUnit = targetUid ? unitByUid.get(targetUid) || null : null;
  const targetReport = targetUid ? finalReports.get(targetUid) || null : null;

  // Build ordered settlement table
  const settlementRows = [
    ...boardUnits.slice().sort((a, b) => {
      if (a.deployOrder !== null && b.deployOrder !== null) return a.deployOrder - b.deployOrder;
      if (a.deployOrder !== null) return -1;
      if (b.deployOrder !== null) return 1;
      return a.x - b.x || a.y - b.y;
    }),
    ...summonedUnits,
  ].map((u) => {
    const report = finalReports.get(u.uid) || null;
    const replacedBy = u.replacedByUid ? unitByUid.get(u.replacedByUid) : null;
    const replacedUnit = u.replacedUid ? unitByUid.get(u.replacedUid) : null;
    return {
      uid: u.uid,
      opId: u.opId,
      name: u.name,
      tier: u.tier,
      position: u.position,
      quality: u.quality,
      x: u.x,
      y: u.y,
      facing: u.facing,
      isAegir: u.isAegir,
      deployOrder: u.deployOrder,
      swallowedNames: (u.swallowedUids || []).map((id) => unitByUid.get(id)?.name || id),
      swallowedUids: u.swallowedUids || [],
      markedByUids: u.markedByUids || [],
      rawSwallowedAtk: u.rawSwallowedAtk || 0,
      phaseADevourAtk: u.phaseADevourAtk || 0,
      devourFinalAtk: u.finalDevourAtk || 0,
      maxHp: u.maxHp || 0,
      openingHp: Math.round(u.openingHp ?? u.maxHp),
      defense: u.defense,
      hitDamage: u.hitDamage,
      moduleReviveHit: u.moduleReviveHit,
      firstLifeStacks: u.firstLifeStacks,
      hitHistory: u.hitHistory || [],
      hpInspireReceived: report?.hpInspireReceived ?? 0,
      damageTaken: u.damageTaken || 0,
      hpAfterPhaseB: u.hpAfterPhaseB ?? 0,
      hitsTaken: u.hitsTaken || 0,
      hitsCancelled: u.hitsCancelled || 0,
      phaseBStatus: u.phaseBStatus,
      finalStatus: u.finalStatus,
      fallOrder: u.fallOrder,
      replacedByUid: u.replacedByUid || null,
      replacedByName: replacedBy?.name || null,
      replacedUid: u.replacedUid || null,
      replacedName: replacedUnit?.name || null,
      swapMissed: Boolean(u.swapMissed),
      effectiveTotalAtk: report ? report.effectiveTotalAtk : 0,
      inspireReceived: report ? report.inspireReceived : 0,
      hasSkillful: report ? report.hasSkillful : false,
      totalAspdBonus: report ? report.totalAspdBonus : 0,
      effectiveAspd: report ? report.effectiveAspd : 100,
      finalBlock: report ? report.finalBlock : 0,
    };
  });

  // Classify visual edge sets: target chain, skadi chain, shared chain
  const targetEdgeKeys = new Set();
  const skadiEdgeKeys = new Set();
  const primarySkadiUid = activeSkadis[0]?.uid || boardUnits.find((u) => u.opId === AEGIR_SKADI2_ID)?.uid || "";

  for (const e of devourEdges) {
    const key = `${e.fromUid}->${e.toUid}`;
    if (e.actorUid === targetUid) targetEdgeKeys.add(key);
    if (e.actorUid === primarySkadiUid) skadiEdgeKeys.add(key);
  }

  return {
    boardMeta,
    egirStacks,
    skillfulStacks,
    steadStacks,
    deputStacks,
    raidStacks, kjeragStacks, victoriaStacks, cold,
    strategyId,
    skadiSkill,
    cetsyrSkill,
    boardCount: boardUnits.length,
    maxPopulation,
    bondStatus,
    activeBondCount,
    egirCount,
    egirActive,
    egirSixActive,
    skillfulActive,
    skillfulRadiusMode,
    skillfulAspdBonus,
    steadActive,
    boardUnits,
    unplacedBoardUnits,
    benchUnits,
    benchMeta,
    summonedUnits,
    activeUnits,
    activeByCell,
    sortedAegirActors,
    markSources,
    swallowedBy,
    markEvents,
    devourEdges,
    targetEdgeKeys,
    skadiEdgeKeys,
    devourStacksGained,
    clementiaFallStacks,
    totalAegirStacksGained: devourStacksGained + clementiaFallStacks,
    totalFallenCount,
    phaseCEvents,
    skadiDetails,
    cetsyrDetails,
    inspireProviders,
    primarySkadiUid,
    seaborn: resolvedSeaborn,
    inspireCoverage,
    skillfulCoverage,
    finalReports,
    teamTotalEffectiveAtk,
    targetUid,
    targetUnit,
    targetReport,
    settlementRows,
    warnings,
  };
}


// --- src/aegirOptimizer.mjs ---


const DIR_KEYS = ["up", "right", "down", "left"];

function cloneStateLite(state) {
  return {
    ...state,
    seaborn: state.seaborn
      ? { ...state.seaborn }
      : { enabled: false, x: null, y: null, freePlace: true, pinned: false },
    units: (state.units || []).map((u) => ({
      ...u,
      equipment: Array.isArray(u.equipment) ? [...u.equipment] : [],
    })),
  };
}

function getDeployableCells(boardMeta) {
  const ground = [];
  const elevated = [];
  const all = [];
  const byKey = new Map();
  for (let y = 0; y < boardMeta.rows; y++) {
    for (let x = 0; x < boardMeta.cols; x++) {
      const key = `${x},${y}`;
      if (boardMeta.disabledSet.has(key)) continue;
      const cell = { x, y, key, elevated: boardMeta.highSet.has(key) };
      all.push(cell);
      byKey.set(key, cell);
      if (cell.elevated) elevated.push(cell);
      else ground.push(cell);
    }
  }
  return { ground, elevated, all, byKey };
}

function dirBetween(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (dx === 1 && dy === 0) return "right";
  if (dx === -1 && dy === 0) return "left";
  if (dx === 0 && dy === 1) return "down";
  if (dx === 0 && dy === -1) return "up";
  return null;
}

function canonicalUnitKey(u) {
  return [
    u.opId,
    u.quality || "elite",
    u.cultivate || "e2_60",
    String(u.potential || 1),
    u.moduleCode || "",
    String(u.moduleLevel || 0),
    (u.equipment || []).join("+"),
    u.uid,
  ].join("|");
}

function layoutSignature(state) {
  return state.units
    .filter((u) => u.zone !== "bench" && Number.isInteger(u.x) && Number.isInteger(u.y))
    .map((u) => `${u.uid}@${u.x},${u.y}:${u.facing}`)
    .sort()
    .join("|");
}

/**
 * Find the best valid Seaborn coordinate for the current unit positions.
 * Strictly bound to Skadi Alter: enabled iff Skadi Alter is on the board.
 */
function pickBestSeabornCell(state, boardMeta, targetUid) {
  const seaborn = state.seaborn || {};
  const boardUnits = (state.units || []).filter(
    (u) => u.zone !== "bench" && Number.isInteger(u.x) && Number.isInteger(u.y)
  );
  const skadi = boardUnits.find((u) => u.opId === AEGIR_SKADI2_ID);
  if (!skadi) {
    return { enabled: false, x: null, y: null, freePlace: true, pinned: false };
  }

  const occupiedKeys = new Set(boardUnits.map((u) => `${u.x},${u.y}`));
  const { cols, rows, disabledSet } = boardMeta;

  // Keep pinned Seaborn if valid and unoccupied
  if (
    seaborn.pinned &&
    Number.isInteger(seaborn.x) &&
    Number.isInteger(seaborn.y) &&
    seaborn.x >= 0 &&
    seaborn.x < cols &&
    seaborn.y >= 0 &&
    seaborn.y < rows &&
    !disabledSet.has(`${seaborn.x},${seaborn.y}`) &&
    !occupiedKeys.has(`${seaborn.x},${seaborn.y}`)
  ) {
    return { ...seaborn, enabled: true, freePlace: true };
  }

  const target = boardUnits.find((u) => u.uid === targetUid)
    || boardUnits.find((u) => u.opId === AEGIR_CLEMNT_ID)
    || null;

  let bestCell = null;
  let bestScore = -Infinity;

  // Seaborn can be placed on ANY deployable, unoccupied tile on the board (NOT restricted by Skadi's attack range)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const cellKey = `${x},${y}`;
      if (disabledSet.has(cellKey) || occupiedKeys.has(cellKey)) continue;

      let score = 0;
      if (target && target.uid !== skadi.uid) {
        const distToTarget = aegirSeabornDistance(x, y, target);
        if (distToTarget === 1) {
          score += 10000;
        } else {
          score -= distToTarget * 100;
        }
      }
      for (const u of boardUnits) {
        if (u.uid === skadi.uid) continue;
        const inSkadi = Math.abs(u.x - skadi.x) + Math.abs(u.y - skadi.y) <= AEGIR_BARD_RADIUS;
        const inSeaborn = aegirSeabornDistance(x, y, u) === 1;
        if (inSeaborn) score += inSkadi ? 1 : 25;
      }
      score -= x * 1e-4 + y * 1e-5;

      if (score > bestScore) {
        bestScore = score;
        bestCell = { x, y };
      }
    }
  }

  if (!bestCell) return { enabled: true, x: null, y: null, freePlace: true, pinned: false };
  return { enabled: true, x: bestCell.x, y: bestCell.y, freePlace: true, pinned: false };
}

/**
 * Evaluate a simulation result according to the selected objective & constraints.
 * Includes a connectivity bonus so Aegir devour chains are never left unnecessarily broken.
 */
function scoreAegirSimulation(sim, {
  objective = "carry_atk",
  requireSkillful = false,
  modeBias = "auto", // "auto" | "carry_only" | "skadi_king" | "double_king"
} = {}) {
  const target = sim.targetReport;
  if (!target) {
    return -1e9 + sim.teamTotalEffectiveAtk * 0.01;
  }

  let penalty = 0;
  if (requireSkillful && sim.skillfulActive && !target.hasSkillful) {
    penalty -= 1e7;
  }

  let primary = 0;
  const isDpsObj = objective === "carry_dps" || objective === "carry_eff";
  if (isDpsObj) {
    const dpsInfo = computeAegirClemntDps(sim);
    primary = dpsInfo ? dpsInfo.dps : target.efficiencyScore;
  } else if (objective === "team_atk") {
    primary = sim.teamTotalEffectiveAtk;
  } else {
    primary = target.effectiveTotalAtk;
  }

  let connectedCount = 0;
  if (sim.egirActive) {
    for (const u of sim.boardUnits) {
      if ((u.swallowedUids && u.swallowedUids.length > 0) || (u.markedByUids && u.markedByUids.length > 0)) {
        connectedCount += 1;
      }
    }
  }

  let bias = 0;
  const biasScale = isDpsObj ? 4 : 1;
  const skadiDetail = sim.skadiDetails[0] || null;
  if (modeBias === "carry_only") {
    if (skadiDetail && skadiDetail.devourAtk > 0) bias -= skadiDetail.devourAtk * 2 * biasScale;
  } else if (modeBias === "skadi_king") {
    if (skadiDetail) {
      bias += skadiDetail.inspireAmount * 0.5 * biasScale;
      if (target.devourFinalAtk > 0) bias -= target.devourFinalAtk * 1.5 * biasScale;
    }
  } else if (modeBias === "double_king") {
    if (target.devourFinalAtk > 0 && target.inspireReceived > 0 && skadiDetail && skadiDetail.devourAtk > 0) {
      bias += 250 * biasScale;
    }
  }

  const tieBreaker =
    connectedCount * 0.05 +
    (target.hasSkillful ? 1 : 0) * 0.01 +
    (target.underflowAspdReceived + target.ulpiaAtkPct * 100) * 1e-3 +
    sim.teamTotalEffectiveAtk * 1e-5 +
    sim.totalAegirStacksGained * 1e-6;

  return primary + penalty + bias + tieBreaker;
}

/**
 * Exhaustive deterministic facing polish for unpinned Aegir units.
 */
function refineFacings(state, boardMeta, evalOpts, passes = 3) {
  const work = cloneStateLite(state);
  work.seaborn = pickBestSeabornCell(work, boardMeta, work.targetUid);
  let bestSim = simulateAegir(work);
  let bestScore = scoreAegirSimulation(bestSim, evalOpts);
  let evals = 1;

  const aegirUidSet = new Set(bestSim.boardUnits.filter((u) => u.isAegir).map((u) => u.uid));
  const indices = [];
  work.units.forEach((u, idx) => {
    if (u.zone !== "bench" && Number.isInteger(u.x) && Number.isInteger(u.y) && !u.pinFacing && aegirUidSet.has(u.uid)) {
      indices.push(idx);
    }
  });
  if (indices.length === 0) return { state: work, sim: bestSim, score: bestScore, evals };

  for (let pass = 0; pass < passes; pass++) {
    let improved = false;
    for (const idx of indices) {
      const origDir = work.units[idx].facing;
      let bestDir = origDir;
      for (const dir of DIR_KEYS) {
        if (dir === origDir) continue;
        work.units[idx].facing = dir;
        const sim = simulateAegir(work);
        evals += 1;
        const sc = scoreAegirSimulation(sim, evalOpts);
        if (sc > bestScore + 1e-9) {
          bestScore = sc;
          bestSim = sim;
          bestDir = dir;
          improved = true;
        }
      }
      work.units[idx].facing = bestDir;
    }
    if (!improved) break;
  }

  return { state: work, sim: bestSim, score: bestScore, evals };
}

/**
 * Exhaustive deterministic local hill-climber (100% clock-free, repeatable!):
 * Iteratively tries:
 *  - Every unpinned Aegir facing rotation
 *  - Every legal pairwise unit swap (including re-optimizing facings of swapped pair!)
 *  - Every legal single-unit move to an empty cell (preferring cells near existing cluster)
 *  - Bench order swaps when Gladiia strategy is active
 * Continues until a true local optimum is reached (zero single-move/swap improvement exists).
 */
function deterministicHillClimb(startState, boardMeta, evalOpts, posByUid, isAegirByUid, deployableCells, maxRounds = 12) {
  let evals = 0;
  let cur = refineFacings(startState, boardMeta, evalOpts, 3);
  evals += cur.evals;

  const boardIndices = [];
  const movableIndices = [];
  const benchIndices = [];
  cur.state.units.forEach((u, idx) => {
    if (u.zone === "bench") {
      benchIndices.push(idx);
    } else if (Number.isInteger(u.x) && Number.isInteger(u.y)) {
      boardIndices.push(idx);
      if (!u.pinPos) movableIndices.push(idx);
    }
  });

  const testAndAccept = (candidate) => {
    candidate.seaborn = pickBestSeabornCell(candidate, boardMeta, candidate.targetUid);
    const sim = simulateAegir(candidate);
    evals += 1;
    const sc = scoreAegirSimulation(sim, evalOpts);
    if (sc > cur.score + 1e-9) {
      cur = { state: candidate, sim, score: sc, evals: 0 };
      return true;
    }
    return false;
  };

  for (let round = 0; round < maxRounds; round++) {
    let improved = false;

    // 1. Exhaustive pairwise swaps between all unpinned board units
    for (let a = 0; a < movableIndices.length; a++) {
      for (let b = a + 1; b < movableIndices.length; b++) {
        const i1 = movableIndices[a];
        const i2 = movableIndices[b];
        const u1 = cur.state.units[i1];
        const u2 = cur.state.units[i2];
        const p1 = posByUid.get(u1.uid) || "MELEE";
        const p2 = posByUid.get(u2.uid) || "MELEE";
        if (!aegirCanDeployAt(boardMeta, p1, u2.x, u2.y) || !aegirCanDeployAt(boardMeta, p2, u1.x, u1.y)) {
          continue;
        }
        const cand = cloneStateLite(cur.state);
        const cu1 = cand.units[i1];
        const cu2 = cand.units[i2];
        const tx = cu1.x;
        const ty = cu1.y;
        cu1.x = cu2.x;
        cu1.y = cu2.y;
        cu2.x = tx;
        cu2.y = ty;
        // Also try inheriting each other's slot facing if unpinned (preserves chain geometry!)
        if (!cu1.pinFacing && !cu2.pinFacing) {
          const tf = cu1.facing;
          cu1.facing = cu2.facing;
          cu2.facing = tf;
        }
        if (testAndAccept(cand)) {
          improved = true;
        } else if (!cur.state.units[i1].pinFacing || !cur.state.units[i2].pinFacing) {
          // Also try swap keeping original facings
          const cand2 = cloneStateLite(cur.state);
          const a1 = cand2.units[i1];
          const a2 = cand2.units[i2];
          a1.x = cur.state.units[i2].x;
          a1.y = cur.state.units[i2].y;
          a2.x = cur.state.units[i1].x;
          a2.y = cur.state.units[i1].y;
          if (testAndAccept(cand2)) improved = true;
        }
      }
    }

    // 2. Single-unit relocation to any legal empty cell (with automatic facing test)
    const occupiedKeys = new Set(
      boardIndices.map((idx) => `${cur.state.units[idx].x},${cur.state.units[idx].y}`)
    );

    for (const idx of movableIndices) {
      const u = cur.state.units[idx];
      const pos = posByUid.get(u.uid) || "MELEE";
      const isAegir = isAegirByUid.get(u.uid);

      // Candidate empty cells: directly adjacent (distance 1) to any placed unit
      const candidateCells = deployableCells.filter((cell) => {
        if (occupiedKeys.has(cell.key)) return false;
        if (!aegirCanDeployAt(boardMeta, pos, cell.x, cell.y)) return false;
        return boardIndices.some((bIdx) => {
          if (bIdx === idx) return false;
          const other = cur.state.units[bIdx];
          return Math.abs(other.x - cell.x) + Math.abs(other.y - cell.y) === 1;
        });
      });

      let bestMoveState = null;
      let bestMoveScore = cur.score;

      for (const cell of candidateCells) {
        let dirsToTry;
        if (u.pinFacing || !isAegir) {
          dirsToTry = [u.facing];
        } else {
          dirsToTry = DIR_KEYS.filter((d) => {
            const nx = cell.x + AEGIR_DIRECTIONS[d].dx;
            const ny = cell.y + AEGIR_DIRECTIONS[d].dy;
            const nKey = `${nx},${ny}`;
            return occupiedKeys.has(nKey) && !(nx === u.x && ny === u.y);
          });
          if (dirsToTry.length === 0) dirsToTry = [u.facing];
        }
        for (const dir of dirsToTry) {
          const cand = cloneStateLite(cur.state);
          cand.units[idx].x = cell.x;
          cand.units[idx].y = cell.y;
          cand.units[idx].facing = dir;
          cand.seaborn = pickBestSeabornCell(cand, boardMeta, cand.targetUid);
          const sim = simulateAegir(cand);
          evals += 1;
          const sc = scoreAegirSimulation(sim, evalOpts);
          if (sc > bestMoveScore + 1e-9) {
            bestMoveScore = sc;
            bestMoveState = cand;
          }
        }
      }

      if (bestMoveState) {
        const polished = refineFacings(bestMoveState, boardMeta, evalOpts, 2);
        evals += polished.evals;
        cur = polished;
        improved = true;
        break; // Re-sync occupiedKeys cleanly
      }
    }

    // 3. Bench order swaps when Gladiia strategy is active
    if (cur.state.strategyId === "band_egir" && benchIndices.length >= 2) {
      for (let a = 0; a < benchIndices.length; a++) {
        for (let b = a + 1; b < benchIndices.length; b++) {
          const cand = cloneStateLite(cur.state);
          const i1 = benchIndices[a];
          const i2 = benchIndices[b];
          const tmp = cand.units[i1];
          cand.units[i1] = cand.units[i2];
          cand.units[i2] = tmp;
          if (testAndAccept(cand)) improved = true;
        }
      }
    }

    if (!improved) break;
    const roundPolish = refineFacings(cur.state, boardMeta, evalOpts, 2);
    evals += roundPolish.evals;
    if (roundPolish.score > cur.score + 1e-9) cur = roundPolish;
  }

  return { ...cur, evals };
}

/**
 * Deterministically enumerate compact self-avoiding paths of exact length `len`
 * starting at `startCell` on the deployable grid.
 * `elevatedBudget` limits how many elevated tiles the path may use (matching # of ranged units).
 */
function findCompactPaths(startCell, len, boardMeta, blockedKeys, elevatedBudget, anchorCell, maxPaths = 45) {
  const results = [];
  if (len <= 0) return [[]];
  if (blockedKeys.has(startCell.key)) return [];
  const startElev = startCell.elevated ? 1 : 0;
  if (startElev > elevatedBudget) return [];

  const { cols, rows, disabledSet, highSet } = boardMeta;
  const visited = new Set(blockedKeys);
  visited.add(startCell.key);
  const path = [startCell];

  function dfs(cur, elevUsed) {
    if (results.length >= maxPaths) return;
    if (path.length === len) {
      results.push(path.slice());
      return;
    }

    const neighbors = [];
    for (const d of DIR_KEYS) {
      const nx = cur.x + AEGIR_DIRECTIONS[d].dx;
      const ny = cur.y + AEGIR_DIRECTIONS[d].dy;
      if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
      const key = `${nx},${ny}`;
      if (disabledSet.has(key) || visited.has(key)) continue;
      const elev = highSet.has(key);
      if (elev && elevUsed + 1 > elevatedBudget) continue;
      const distAnchor = anchorCell ? Math.abs(nx - anchorCell.x) + Math.abs(ny - anchorCell.y) : 0;
      neighbors.push({ x: nx, y: ny, key, elevated: elev, distAnchor });
    }

    // Prefer neighbors close to anchor (compact formations keep auras/inspire tight!) and deterministic (x,y)
    neighbors.sort((a, b) => a.distAnchor - b.distAnchor || a.x - b.x || a.y - b.y);

    for (const nb of neighbors) {
      visited.add(nb.key);
      path.push(nb);
      dfs(nb, elevUsed + (nb.elevated ? 1 : 0));
      path.pop();
      visited.delete(nb.key);
      if (results.length >= maxPaths) return;
    }
  }

  dfs(startCell, startElev);
  return results;
}

/**
 * Assign a pool of unpinned units onto a directed list of cells `slots = [{x, y, elevated, facing}, ...]`
 * respecting terrain legality, placing non-Aegirs at tail slots, and placing key aura units
 * (Ulpianus, Mizuki, Underflow) in slots closest to Carry!
 */
function assignUnitsToDirectedSlots(baseState, fixedPlacements, directedSlots, unpinnedPool, metaByUid, carryCoord, boardMeta) {
  const work = cloneStateLite(baseState);
  const unitByUid = new Map(work.units.map((u) => [u.uid, u]));
  const usedUids = new Set();

  // Apply fixed placements first (pinned units + explicitly placed Carry / Skadi2)
  for (const fp of fixedPlacements) {
    const u = unitByUid.get(fp.uid);
    if (!u) continue;
    u.x = fp.x;
    u.y = fp.y;
    if (!u.pinFacing && fp.facing) u.facing = fp.facing;
    usedUids.add(u.uid);
  }

  const remaining = unpinnedPool.filter((u) => !usedUids.has(u.uid));
  const nonAegirs = remaining.filter((u) => !metaByUid.get(u.uid)?.isAegir)
    .sort((a, b) => (metaByUid.get(b.uid)?.devourBareAtk || 0) - (metaByUid.get(a.uid)?.devourBareAtk || 0));
  const aegirs = remaining.filter((u) => metaByUid.get(u.uid)?.isAegir);

  // Assign slots: tail slot(s) first get highest-ATK non-Aegir feeder (if terrain matches!),
  // elevated slots get ranged units, slots nearest to Carry get Ulpianus / Mizuki / Underflow!
  const slotAssignment = new Array(directedSlots.length).fill(null);
  const assignedUids = new Set();

  // 1. Place non-Aegirs at the END of the chain (reverse order) so they NEVER break Aegir propagation!
  for (const na of nonAegirs) {
    const pos = metaByUid.get(na.uid)?.position || "MELEE";
    for (let i = directedSlots.length - 1; i >= 0; i--) {
      if (slotAssignment[i]) continue;
      if (directedSlots[i].elevated && pos !== "RANGED") continue;
      slotAssignment[i] = na;
      assignedUids.add(na.uid);
      break;
    }
  }

  // 2. Place remaining elevated slots with ranged Aegirs first
  const freeAegirs = () => aegirs.filter((u) => !assignedUids.has(u.uid));
  for (let i = 0; i < directedSlots.length; i++) {
    if (slotAssignment[i] || !directedSlots[i].elevated) continue;
    const ranged = freeAegirs().find((u) => metaByUid.get(u.uid)?.position === "RANGED");
    if (!ranged) return null; // Cannot satisfy elevated slot with available ranged units
    slotAssignment[i] = ranged;
    assignedUids.add(ranged.uid);
  }

  // 3. Prioritize key aura Aegirs on slots adjacent to Carry (Skillful provider first so hard constraint is met!)
  const priorityOrder = [
    { opId: AEGIR_MIZUKI_ID, wantOrtho: false },
    { opId: AEGIR_ULPIA_ID, wantOrtho: true },
    { opId: AEGIR_UDFLOW_ID, wantOrtho: true },
    { opId: AEGIR_GHOST2_ID, wantOrtho: false },
  ];

  for (const pref of priorityOrder) {
    const cand = freeAegirs().find((u) => u.opId === pref.opId);
    if (!cand) continue;
    const pos = metaByUid.get(cand.uid)?.position || "MELEE";
    let bestSlotIdx = -1;
    let bestMetric = Infinity;
    for (let i = 0; i < directedSlots.length; i++) {
      if (slotAssignment[i]) continue;
      if (directedSlots[i].elevated && pos !== "RANGED") continue;
      const dx = Math.abs(directedSlots[i].x - carryCoord.x);
      const dy = Math.abs(directedSlots[i].y - carryCoord.y);
      const ortho = dx + dy;
      const cheby = Math.max(dx, dy);
      // For Chebyshev-8 providers (Mizuki / Specter2), prefer diagonal (cheby=1, ortho=2) so ortho-1 stays free for Ulpianus/Underflow!
      const dist = pref.wantOrtho
        ? ortho
        : (cheby === 1 && ortho === 2 ? 0.5 : cheby === 1 ? 1.0 : cheby * 2);
      const metric = dist * 100 + i;
      if (metric < bestMetric) {
        bestMetric = metric;
        bestSlotIdx = i;
      }
    }
    if (bestSlotIdx >= 0) {
      slotAssignment[bestSlotIdx] = cand;
      assignedUids.add(cand.uid);
    }
  }

  // 4. Fill any remaining directed slots with remaining Aegirs (highest ATK first)
  const rest = remaining
    .filter((u) => !assignedUids.has(u.uid))
    .sort((a, b) => (metaByUid.get(b.uid)?.devourBareAtk || 0) - (metaByUid.get(a.uid)?.devourBareAtk || 0));

  for (let i = 0; i < directedSlots.length; i++) {
    if (slotAssignment[i]) continue;
    const idx = rest.findIndex((u) => !(directedSlots[i].elevated && (metaByUid.get(u.uid)?.position || "MELEE") !== "RANGED"));
    if (idx < 0) return null;
    slotAssignment[i] = rest[idx];
    assignedUids.add(rest[idx].uid);
    rest.splice(idx, 1);
  }

  // Write coordinates & facings
  const occupied = new Set(fixedPlacements.map((p) => `${p.x},${p.y}`));
  for (let i = 0; i < directedSlots.length; i++) {
    const u = unitByUid.get(slotAssignment[i].uid);
    const slot = directedSlots[i];
    u.x = slot.x;
    u.y = slot.y;
    if (!u.pinFacing && slot.facing) u.facing = slot.facing;
    occupied.add(`${slot.x},${slot.y}`);
  }

  // If any unpinned unit wasn't placed in directedSlots (e.g. grid smaller than chain), place on nearest legal cell
  const { all } = getDeployableCells(boardMeta);
  for (const uRaw of rest) {
    const u = unitByUid.get(uRaw.uid);
    const pos = metaByUid.get(u.uid)?.position || "MELEE";
    const legal = all
      .filter((c) => !occupied.has(c.key) && aegirCanDeployAt(boardMeta, pos, c.x, c.y))
      .sort((a, b) => {
        const da = Math.abs(a.x - carryCoord.x) + Math.abs(a.y - carryCoord.y);
        const db = Math.abs(b.x - carryCoord.x) + Math.abs(b.y - carryCoord.y);
        return da - db || a.x - b.x || a.y - b.y;
      });
    if (legal.length === 0) return null;
    u.x = legal[0].x;
    u.y = legal[0].y;
    occupied.add(legal[0].key);
  }

  work.seaborn = pickBestSeabornCell(work, boardMeta, work.targetUid);
  return work;
}

/**
 * Deterministic Exact-Topology Candidate Generator.
 * Builds unbroken connected Chains, Y-Forks (Double Fish-King), Ring-Entry formations,
 * and Skadi-Rooted full-board chains (for when Carry's pinned facing points into a wall!).
 */
function buildCanonicalCandidates(baseState, boardMeta, initSim, evalOpts) {
  const { all: deployableCells, byKey } = getDeployableCells(boardMeta);
  const metaByUid = new Map(initSim.boardUnits.map((u) => [u.uid, u]));
  const targetUid = initSim.targetUid;

  const boardRaw = baseState.units.filter(
    (u) => u.zone !== "bench" && Number.isInteger(u.x) && Number.isInteger(u.y)
  );
  if (boardRaw.length < 2) return [];

  // Canonicalize unpinned units order (100% independent of current coordinates!)
  const pinnedUnits = boardRaw
    .filter((u) => u.pinPos)
    .sort((a, b) => a.x - b.x || a.y - b.y || canonicalUnitKey(a).localeCompare(canonicalUnitKey(b)));
  const unpinnedUnits = boardRaw
    .filter((u) => !u.pinPos)
    .sort((a, b) => canonicalUnitKey(a).localeCompare(canonicalUnitKey(b)));

  const carryUnit = boardRaw.find((u) => u.uid === targetUid) || boardRaw[0];
  const skadiUnit = boardRaw.find((u) => u.opId === AEGIR_SKADI2_ID && u.uid !== carryUnit.uid) || null;
  const carryPos = metaByUid.get(carryUnit.uid)?.position || "MELEE";
  const skadiPos = skadiUnit ? (metaByUid.get(skadiUnit.uid)?.position || "RANGED") : "RANGED";
  // Seaborn is strictly bound to Skadi Alter, so whenever Skadi Alter is on board she can extend reach via Seaborn
  const maxReach = 99;

  const candidates = [];
  const seenSigs = new Set();
  let evals = 0;

  function consider(state, archetype = "general") {
    if (!state) return;
    const sig = layoutSignature(state);
    if (seenSigs.has(sig)) return;
    seenSigs.add(sig);
    const sim = simulateAegir(state);
    evals += 1;
    const score = scoreAegirSimulation(sim, evalOpts);
    candidates.push({ state, sim, score, archetype });
  }

  // Candidate anchor positions for Carry
  const carryAnchors = carryUnit.pinPos
    ? [byKey.get(`${carryUnit.x},${carryUnit.y}`)].filter(Boolean)
    : deployableCells
        .filter((c) => aegirCanDeployAt(boardMeta, carryPos, c.x, c.y))
        .filter((c) => !pinnedUnits.some((p) => p.uid !== carryUnit.uid && p.x === c.x && p.y === c.y))
        .slice(0, 8);

  const pinnedKeysExcept = (excludeUids) => {
    const s = new Set();
    for (const p of pinnedUnits) {
      if (!excludeUids.has(p.uid)) s.add(`${p.x},${p.y}`);
    }
    return s;
  };

  // Count how many ranged units exist in a pool
  const countRanged = (pool) => pool.filter((u) => metaByUid.get(u.uid)?.position === "RANGED").length;

  for (const cCell of carryAnchors) {
    const validCarryDirs = carryUnit.pinFacing
      ? [carryUnit.facing]
      : DIR_KEYS;

    // -----------------------------------------------------------------------
    // Topology A: Carry-Front Connected Chain + Double-Fish-King Y-Fork / Serial
    // -----------------------------------------------------------------------
    for (const cDir of validCarryDirs) {
      const fx = cCell.x + AEGIR_DIRECTIONS[cDir].dx;
      const fy = cCell.y + AEGIR_DIRECTIONS[cDir].dy;
      const p0 = byKey.get(`${fx},${fy}`);
      if (!p0) continue; // Carry facing points into wall / void / spawn!

      // Pool excluding Carry and other pinned units
      const nonCarryUnpinned = unpinnedUnits.filter((u) => u.uid !== carryUnit.uid);
      const nonCarryNonSkadi = nonCarryUnpinned.filter((u) => u.uid !== skadiUnit?.uid);
      const otherPinned = pinnedUnits.filter((p) => p.uid !== carryUnit.uid && p.uid !== skadiUnit?.uid);

      // A1. Single full-board unbroken chain starting at p0 (including Skadi2 inside chain for serial / single king)
      if (!otherPinned.some((p) => p.x === p0.x && p.y === p0.y)) {
        const blocked = pinnedKeysExcept(new Set([carryUnit.uid]));
        blocked.add(cCell.key);
        const chainLen = nonCarryUnpinned.length;
        const elevBudget = countRanged(nonCarryUnpinned);
        const paths = findCompactPaths(p0, chainLen, boardMeta, blocked, elevBudget, cCell, 12);
        const fixedBase = [
          ...otherPinned.map((p) => ({ uid: p.uid, x: p.x, y: p.y, facing: p.facing })),
          { uid: carryUnit.uid, x: cCell.x, y: cCell.y, facing: cDir },
        ];
        for (const path of paths) {
          const slots = path.map((cell, i) => ({
            x: cell.x,
            y: cell.y,
            elevated: cell.elevated,
            facing: i + 1 < path.length ? dirBetween(cell, path[i + 1]) : cDir,
          }));
          consider(assignUnitsToDirectedSlots(baseState, fixedBase, slots, nonCarryUnpinned, metaByUid, cCell, boardMeta), "chain");
        }

        // Also try serial high-HP chain: Skadi2 explicitly at p0 (first victim of Carry!)
        if (skadiUnit && !skadiUnit.pinPos && !(p0.elevated && skadiPos !== "RANGED")) {
          const serialPaths = findCompactPaths(
            p0,
            chainLen,
            boardMeta,
            blocked,
            (p0.elevated ? 1 : 0) + countRanged(nonCarryNonSkadi),
            cCell,
            16
          );
          for (const path of serialPaths) {
            if (path.length < 2) continue;
            const serialFixed = [
              ...fixedBase,
              { uid: skadiUnit.uid, x: path[0].x, y: path[0].y, facing: dirBetween(path[0], path[1]) },
            ];
            const tailSlots = path.slice(1).map((cell, i) => ({
              x: cell.x,
              y: cell.y,
              elevated: cell.elevated,
              facing: i + 1 < path.length - 1 ? dirBetween(cell, path[i + 2]) : cDir,
            }));
            consider(assignUnitsToDirectedSlots(baseState, serialFixed, tailSlots, nonCarryNonSkadi, metaByUid, cCell, boardMeta), "serial");
          }
        }
      }

      // A2. Double-Fish-King Y-Forks:
      //   - Direct fork: Skadi2 adjacent to p0 -> p0 -> ... (trunk of length N - 2)
      //   - 1-hop branch fork: Skadi2 -> q1 -> p0 -> ... (trunk of length N - 3; matches Battlefield 05 optimal!)
      if (skadiUnit) {
        const skadiCandidates = skadiUnit.pinPos
          ? [byKey.get(`${skadiUnit.x},${skadiUnit.y}`)].filter(Boolean)
          : deployableCells
              .filter((c) => {
                if (c.key === cCell.key || c.key === p0.key) return false;
                if (otherPinned.some((p) => p.x === c.x && p.y === c.y)) return false;
                if (!aegirCanDeployAt(boardMeta, skadiPos, c.x, c.y)) return false;
                return Math.abs(c.x - cCell.x) + Math.abs(c.y - cCell.y) <= maxReach;
              })
              .sort((a, b) => {
                const da = Math.abs(a.x - p0.x) + Math.abs(a.y - p0.y);
                const db = Math.abs(b.x - p0.x) + Math.abs(b.y - p0.y);
                return da - db || a.x - b.x || a.y - b.y;
              });

        const fixedCarryAndPinned = [
          ...otherPinned.map((p) => ({ uid: p.uid, x: p.x, y: p.y, facing: p.facing })),
          { uid: carryUnit.uid, x: cCell.x, y: cCell.y, facing: cDir },
        ];

        // Direct fork: Skadi2 adjacent to p0
        const directSkadis = skadiCandidates.filter((s) => Math.abs(s.x - p0.x) + Math.abs(s.y - p0.y) === 1).slice(0, 6);
        for (const sCell of directSkadis) {
          const sDir = dirBetween(sCell, p0);
          if (skadiUnit.pinFacing && skadiUnit.facing !== sDir) continue;
          const blocked = pinnedKeysExcept(new Set([carryUnit.uid, skadiUnit.uid]));
          blocked.add(cCell.key);
          blocked.add(sCell.key);
          const trunkPaths = findCompactPaths(p0, nonCarryNonSkadi.length, boardMeta, blocked, countRanged(nonCarryNonSkadi), cCell, 10);
          const fixed = [...fixedCarryAndPinned, { uid: skadiUnit.uid, x: sCell.x, y: sCell.y, facing: sDir }];
          for (const path of trunkPaths) {
            const slots = path.map((cell, i) => ({
              x: cell.x,
              y: cell.y,
              elevated: cell.elevated,
              facing: i + 1 < path.length ? dirBetween(cell, path[i + 1]) : cDir,
            }));
            consider(assignUnitsToDirectedSlots(baseState, fixed, slots, nonCarryNonSkadi, metaByUid, cCell, boardMeta), "fork");
          }
        }

        // 1-hop branch fork: Skadi2 -> q1 -> p0 -> trunk (allows Skadi2 on elevated high ground feeding via 1 Aegir into trunk!)
        if (nonCarryNonSkadi.length >= 2) {
          const branchSkadis = skadiCandidates.filter((s) => Math.abs(s.x - p0.x) + Math.abs(s.y - p0.y) === 2).slice(0, 10);
          for (const sCell of branchSkadis) {
            // Find shared orthogonal bridge tile q1 between sCell and p0
            const bridges = [];
            for (const d of DIR_KEYS) {
              const bx = sCell.x + AEGIR_DIRECTIONS[d].dx;
              const by = sCell.y + AEGIR_DIRECTIONS[d].dy;
              const bCell = byKey.get(`${bx},${by}`);
              if (!bCell || bCell.key === cCell.key || bCell.key === p0.key) continue;
              if (otherPinned.some((p) => p.x === bCell.x && p.y === bCell.y)) continue;
              if (Math.abs(bCell.x - p0.x) + Math.abs(bCell.y - p0.y) === 1) {
                bridges.push({ bCell, sDir: d, bDir: dirBetween(bCell, p0) });
              }
            }
            for (const { bCell, sDir, bDir } of bridges) {
              if (skadiUnit.pinFacing && skadiUnit.facing !== sDir) continue;
              const blocked = pinnedKeysExcept(new Set([carryUnit.uid, skadiUnit.uid]));
              blocked.add(cCell.key);
              blocked.add(sCell.key);
              blocked.add(bCell.key);
              const elevForTrunk = countRanged(nonCarryNonSkadi) - (bCell.elevated ? 1 : 0);
              if (elevForTrunk < 0) continue;
              const trunkPaths = findCompactPaths(p0, nonCarryNonSkadi.length - 1, boardMeta, blocked, elevForTrunk, cCell, 8);
              const fixed = [...fixedCarryAndPinned, { uid: skadiUnit.uid, x: sCell.x, y: sCell.y, facing: sDir }];
              for (const path of trunkPaths) {
                // Put bridge slot right after p0 in slots (must be an Aegir, never non-Aegir!)
                const slots = [
                  { x: bCell.x, y: bCell.y, elevated: bCell.elevated, facing: bDir },
                  ...path.map((cell, i) => ({
                    x: cell.x,
                    y: cell.y,
                    elevated: cell.elevated,
                    facing: i + 1 < path.length ? dirBetween(cell, path[i + 1]) : cDir,
                  })),
                ];
                consider(assignUnitsToDirectedSlots(baseState, fixed, slots, nonCarryNonSkadi, metaByUid, cCell, boardMeta), "branch_fork");
              }
            }
          }
        }
      }

      // A3. Closed 2x2 Ring containing p0 + Dual Entry (环内外定理!)
      {
        const ringOrigins = [
          { rx: p0.x, ry: p0.y },
          { rx: p0.x - 1, ry: p0.y },
          { rx: p0.x, ry: p0.y - 1 },
          { rx: p0.x - 1, ry: p0.y - 1 },
        ];
        const nonCarryNonSkadi = unpinnedUnits.filter((u) => u.uid !== carryUnit.uid && u.uid !== skadiUnit?.uid);
        const otherPinned = pinnedUnits.filter((p) => p.uid !== carryUnit.uid && p.uid !== skadiUnit?.uid);
        for (const { rx, ry } of ringOrigins) {
          const quad = [
            byKey.get(`${rx},${ry}`),
            byKey.get(`${rx + 1},${ry}`),
            byKey.get(`${rx + 1},${ry + 1}`),
            byKey.get(`${rx},${ry + 1}`),
          ];
          if (quad.some((q) => !q || q.key === cCell.key || otherPinned.some((p) => p.x === q.x && p.y === q.y))) continue;
          const cwDirs = ["right", "down", "left", "up"];
          const ringSlots = quad.map((cell, i) => ({ x: cell.x, y: cell.y, elevated: cell.elevated, facing: cwDirs[i] }));
          if (skadiUnit && !skadiUnit.pinPos) {
            const adjSkadis = deployableCells.filter((c) => {
              if (c.key === cCell.key || quad.some((q) => q.key === c.key)) return false;
              if (!aegirCanDeployAt(boardMeta, skadiPos, c.x, c.y)) return false;
              if (Math.abs(c.x - cCell.x) + Math.abs(c.y - cCell.y) > maxReach) return false;
              return quad.some((q) => Math.abs(q.x - c.x) + Math.abs(q.y - c.y) === 1);
            }).slice(0, 6);
            for (const sCell of adjSkadis) {
              const adjQ = quad.find((q) => Math.abs(q.x - sCell.x) + Math.abs(q.y - sCell.y) === 1);
              const sDir = dirBetween(sCell, adjQ);
              if (skadiUnit.pinFacing && skadiUnit.facing !== sDir) continue;
              const fixed = [
                ...otherPinned.map((p) => ({ uid: p.uid, x: p.x, y: p.y, facing: p.facing })),
                { uid: carryUnit.uid, x: cCell.x, y: cCell.y, facing: cDir },
                { uid: skadiUnit.uid, x: sCell.x, y: sCell.y, facing: sDir },
              ];
              if (nonCarryNonSkadi.length >= 4) {
                consider(assignUnitsToDirectedSlots(baseState, fixed, ringSlots, nonCarryNonSkadi, metaByUid, cCell, boardMeta));
              }
            }
          }
        }
      }
    }

    // -----------------------------------------------------------------------
    // Topology B: Skadi-Rooted Unbroken Full-Board Chain
    // Essential when Carry's pinned facing points into a wall / red spawn / off-board,
    // OR in Skadi-King mode! Guarantees ZERO disconnected Aegirs!
    // -----------------------------------------------------------------------
    if (skadiUnit) {
      const nonCarryNonSkadi = unpinnedUnits.filter((u) => u.uid !== carryUnit.uid && u.uid !== skadiUnit.uid);
      const otherPinned = pinnedUnits.filter((p) => p.uid !== carryUnit.uid && p.uid !== skadiUnit.uid);
      const skadiAnchors = skadiUnit.pinPos
        ? [byKey.get(`${skadiUnit.x},${skadiUnit.y}`)].filter(Boolean)
        : deployableCells
            .filter((c) => {
              if (c.key === cCell.key) return false;
              if (otherPinned.some((p) => p.x === c.x && p.y === c.y)) return false;
              if (!aegirCanDeployAt(boardMeta, skadiPos, c.x, c.y)) return false;
              return Math.abs(c.x - cCell.x) + Math.abs(c.y - cCell.y) <= maxReach;
            })
            .sort((a, b) => {
              const da = Math.abs(a.x - cCell.x) + Math.abs(a.y - cCell.y);
              const db = Math.abs(b.x - cCell.x) + Math.abs(b.y - cCell.y);
              return da - db || a.x - b.x || a.y - b.y;
            })
            .slice(0, 12);

      for (const sCell of skadiAnchors) {
        const sDirs = skadiUnit.pinFacing ? [skadiUnit.facing] : DIR_KEYS;
        for (const sDir of sDirs) {
          const fx = sCell.x + AEGIR_DIRECTIONS[sDir].dx;
          const fy = sCell.y + AEGIR_DIRECTIONS[sDir].dy;
          const start = byKey.get(`${fx},${fy}`);
          if (!start || start.key === cCell.key || otherPinned.some((p) => p.x === start.x && p.y === start.y)) continue;

          const blocked = pinnedKeysExcept(new Set([carryUnit.uid, skadiUnit.uid]));
          blocked.add(cCell.key);
          blocked.add(sCell.key);
          const paths = findCompactPaths(start, nonCarryNonSkadi.length, boardMeta, blocked, countRanged(nonCarryNonSkadi), cCell, 10);
          const fixed = [
            ...otherPinned.map((p) => ({ uid: p.uid, x: p.x, y: p.y, facing: p.facing })),
            { uid: carryUnit.uid, x: cCell.x, y: cCell.y, facing: carryUnit.facing },
            { uid: skadiUnit.uid, x: sCell.x, y: sCell.y, facing: sDir },
          ];
          for (const path of paths) {
            const slots = path.map((cell, i) => ({
              x: cell.x,
              y: cell.y,
              elevated: cell.elevated,
              facing: i + 1 < path.length ? dirBetween(cell, path[i + 1]) : sDir,
            }));
            consider(assignUnitsToDirectedSlots(baseState, fixed, slots, nonCarryNonSkadi, metaByUid, cCell, boardMeta));
          }
        }
      }
    }
  }

  // Fallback compact cluster candidate if map is tiny or heavily pinned
  if (candidates.length === 0) {
    const work = cloneStateLite(baseState);
    const occupied = new Set(pinnedUnits.map((p) => `${p.x},${p.y}`));
    const cRef = pinnedUnits[0] || deployableCells[0];
    for (const raw of unpinnedUnits) {
      const u = work.units.find((x) => x.uid === raw.uid);
      const pos = metaByUid.get(u.uid)?.position || "MELEE";
      const open = deployableCells
        .filter((c) => !occupied.has(c.key) && aegirCanDeployAt(boardMeta, pos, c.x, c.y))
        .sort((a, b) => {
          const da = Math.abs(a.x - cRef.x) + Math.abs(a.y - cRef.y);
          const db = Math.abs(b.x - cRef.x) + Math.abs(b.y - cRef.y);
          return da - db || a.x - b.x || a.y - b.y;
        });
      if (open.length > 0) {
        u.x = open[0].x;
        u.y = open[0].y;
        occupied.add(open[0].key);
      }
    }
    consider(work);
  }

  // Sort deterministically by score descending, then canonical layout signature
  candidates.sort((a, b) => (b.score - a.score) || layoutSignature(a.state).localeCompare(layoutSignature(b.state)));
  return { candidates, evals };
}

/**
 * Main deterministic constrained Aegir layout optimizer.
 * Guarantees:
 *  1. 100% deterministic & order-invariant: same roster + same pins ALWAYS produces the exact same optimal layout!
 *  2. Strictly honors pinPos, pinFacing, and melee/ranged terrain legality.
 *  3. Constructs unbroken connected Aegir devour chains/forks/rings (never leaves Aegirs dangling when connectable).
 *  4. Never returns a layout worse than the initial state.
 */
function optimizeAegirLayout(rawState, options = {}) {
  const startTime = typeof performance !== "undefined" ? performance.now() : Date.now();
  const objective = options.objective || "carry_atk";
  const requireSkillful = Boolean(options.requireSkillful);
  const modeBias = options.modeBias || "auto";
  const evalOpts = { objective, requireSkillful, modeBias };

  const boardMeta = aegirGetBoardMeta(rawState);
  const baseState = cloneStateLite(rawState);
  const initSim = simulateAegir(baseState);
  const initScore = scoreAegirSimulation(initSim, evalOpts);

  const boardRawUnits = baseState.units.filter(
    (u) => u.zone !== "bench" && Number.isInteger(u.x) && Number.isInteger(u.y)
  );
  if (boardRawUnits.length === 0) {
    return {
      state: baseState,
      sim: initSim,
      initialSim: initSim,
      improved: false,
      elapsedMs: 0,
      evaluations: 1,
    };
  }

  // If Gladiia strategy is active, pre-canonicalize bench order so highest-value Aegirs start rightmost
  const canonicalBase = cloneStateLite(baseState);
  if (canonicalBase.strategyId === "band_egir") {
    const benchIndices = [];
    canonicalBase.units.forEach((u, idx) => {
      if (u.zone === "bench") benchIndices.push(idx);
    });
    const benchPriority = (opId) => {
      if (opId === AEGIR_SKADI2_ID) return 100;
      if (opId === AEGIR_ULPIA_ID) return 90;
      if (opId === AEGIR_UDFLOW_ID) return 85;
      if (opId === AEGIR_MIZUKI_ID) return 80;
      return 10;
    };
    const sortedBench = benchIndices
      .map((idx) => canonicalBase.units[idx])
      .sort((a, b) => (benchPriority(a.opId) - benchPriority(b.opId)) || canonicalUnitKey(a).localeCompare(canonicalUnitKey(b)));
    benchIndices.forEach((idx, k) => {
      canonicalBase.units[idx] = sortedBench[k];
    });
  }

  const { all: deployableCells } = getDeployableCells(boardMeta);
  const posByUid = new Map(initSim.boardUnits.map((u) => [u.uid, u.position]));
  const isAegirByUid = new Map(initSim.boardUnits.map((u) => [u.uid, u.isAegir]));

  // Stage 1: Exact canonical connected topology enumeration
  const { candidates, evals: enumEvals } = buildCanonicalCandidates(canonicalBase, boardMeta, initSim, evalOpts);
  let totalEvals = 1 + enumEvals;

  // Stage 2: Deterministic exhaustive hill-climb on top diverse archetype seeds
  const isFast = Boolean(options.fast);
  const maxSeeds = isFast ? 1 : 4;
  const climbRounds = isFast ? 1 : 4;
  const topSeeds = [];
  const pickedSigs = new Set();
  const pickedArchetypes = new Set();
  for (const c of candidates) {
    const sig = layoutSignature(c.state);
    if (pickedSigs.has(sig) || pickedArchetypes.has(c.archetype)) continue;
    pickedSigs.add(sig);
    pickedArchetypes.add(c.archetype);
    topSeeds.push(c);
    if (topSeeds.length >= maxSeeds) break;
  }
  for (const c of candidates) {
    if (topSeeds.length >= Math.min(3, maxSeeds)) break;
    const sig = layoutSignature(c.state);
    if (pickedSigs.has(sig)) continue;
    pickedSigs.add(sig);
    topSeeds.push(c);
  }

  let globalBest = null;
  for (const seed of topSeeds) {
    const climbed = deterministicHillClimb(
      seed.state,
      boardMeta,
      evalOpts,
      posByUid,
      isAegirByUid,
      deployableCells,
      climbRounds
    );
    totalEvals += climbed.evals;
    if (
      !globalBest ||
      climbed.score > globalBest.score + 1e-9 ||
      (Math.abs(climbed.score - globalBest.score) <= 1e-9 &&
        layoutSignature(climbed.state) < layoutSignature(globalBest.state))
    ) {
      globalBest = climbed;
    }
  }

  // Guarantee: never return worse than initial layout (only if initial strictly beats all canonical solutions)
  if (!globalBest || initScore > globalBest.score + 1e-6) {
    const initClimbed = deterministicHillClimb(
      baseState,
      boardMeta,
      evalOpts,
      posByUid,
      isAegirByUid,
      deployableCells,
      isFast ? 2 : 8
    );
    totalEvals += initClimbed.evals;
    if (!globalBest || initClimbed.score > globalBest.score + 1e-6) {
      globalBest = initClimbed;
    }
  }

  globalBest.state.seaborn = pickBestSeabornCell(globalBest.state, boardMeta, globalBest.state.targetUid);
  const finalSim = simulateAegir(globalBest.state);
  const finalScore = scoreAegirSimulation(finalSim, evalOpts);

  const now = typeof performance !== "undefined" ? performance.now() : Date.now();
  const elapsedMs = Math.round((now - startTime) * 10) / 10;

  return {
    state: globalBest.state,
    sim: finalSim,
    score: finalScore,
    initialSim: initSim,
    improved: finalScore > initScore + 1e-6,
    elapsedMs,
    evaluations: totalEvals,
  };
}

function rosterUnitSignature(u) {
  return [
    u.opId,
    u.quality || "elite",
    u.cultivate || "e2_60",
    String(u.potential || 1),
    u.moduleCode || "",
    String(u.moduleLevel || 0),
    (u.equipment || []).join("+"),
    u.pinPos ? `P@${u.x},${u.y}` : "",
    u.pinFacing ? `F:${u.facing}` : "",
  ].join("|");
}

function generateAegirMultisetCombinations(indices, units, k) {
  const results = [];
  const chosen = [];
  function dfs(start, need) {
    if (need === 0) {
      results.push(chosen.slice());
      return;
    }
    const seenAtDepth = new Set();
    for (let i = start; i <= indices.length - need; i++) {
      const idx = indices[i];
      const sig = rosterUnitSignature(units[idx]);
      if (seenAtDepth.has(sig)) continue;
      seenAtDepth.add(sig);
      chosen.push(idx);
      dfs(i + 1, need - 1);
      chosen.pop();
    }
  }
  dfs(0, k);
  return results;
}

/**
 * Inspect pool & limit eligibility for optimizing across currently placed field units + bench units.
 * Unplaced board units ("待摆放干员") are strictly excluded (aligned with Stack Calculator).
 */
function getAegirRosterOptimizationMeta(rawState, maxExtra = AEGIR_MAX_ROSTER_EXTRA_UNITS) {
  const boardMeta = aegirGetBoardMeta(rawState || {});
  const { all: validCells, ground: groundCells } = getDeployableCells(boardMeta);
  const maxPopulation = aegirClampInt(rawState?.maxPopulation, 1, AEGIR_MAX_POPULATION, AEGIR_MAX_POPULATION);
  const maxFieldSlots = Math.min(validCells.length, maxPopulation);

  const fieldIndices = [];
  const benchIndices = [];
  const pinnedFieldIndices = [];
  (rawState?.units || []).forEach((u, idx) => {
    if (u.zone === "bench") {
      benchIndices.push(idx);
    } else if (Number.isInteger(u.x) && Number.isInteger(u.y)) {
      const st = aegirGetOpStats(u.opId);
      if (st && aegirCanDeployAt(boardMeta, st.position, u.x, u.y)) {
        fieldIndices.push(idx);
        if (u.pinPos) pinnedFieldIndices.push(idx);
      }
    }
  });

  const poolIndices = [...fieldIndices, ...benchIndices];
  const poolCount = poolIndices.length;
  const targetCount = Math.min(maxFieldSlots, poolCount);
  const extraCount = Math.max(0, poolCount - targetCount);
  const isOverPop = fieldIndices.length > maxFieldSlots;

  return {
    boardMeta,
    validCells,
    groundCells,
    maxPopulation,
    maxFieldSlots,
    fieldIndices,
    benchIndices,
    pinnedFieldIndices,
    poolIndices,
    poolCount,
    targetCount,
    extraCount,
    maxExtra,
    isOverPop,
    exceedsLimit: extraCount > maxExtra,
  };
}

/**
 * Multi-operator roster + layout optimization (aligned with Stack Calculator's optimizeRosterLayout).
 * Selects the optimal `targetCount` units from placed board + bench (excluding 待摆放干员),
 * respecting `maxPopulation` (1~9), `pinPos`/`pinFacing`, terrain legality, and Skadi2+Seaborn binding.
 */
function optimizeAegirRosterLayout(rawState, options = {}) {
  const startTime = typeof performance !== "undefined" ? performance.now() : Date.now();
  const objective = options.objective || "carry_atk";
  const requireSkillful = Boolean(options.requireSkillful);
  const maxExtra = options.maxExtra ?? AEGIR_MAX_ROSTER_EXTRA_UNITS;
  const evalOpts = { objective, requireSkillful, modeBias: "auto" };

  const baseState = cloneStateLite(rawState);
  const meta = getAegirRosterOptimizationMeta(baseState, maxExtra);
  const initSim = simulateAegir(baseState);
  const initScore = scoreAegirSimulation(initSim, evalOpts);

  const baseResult = {
    status: "ok",
    improved: false,
    fixedOverPop: false,
    state: baseState,
    sim: initSim,
    initialSim: initSim,
    poolCount: meta.poolCount,
    targetCount: meta.targetCount,
    extraCount: meta.extraCount,
    maxExtra,
    evaluatedCombinations: 0,
    movedToBoard: [],
    movedToBench: [],
    elapsedMs: 0,
  };

  if (meta.poolCount === 0 || meta.validCells.length === 0) {
    return { ...baseResult, status: "empty" };
  }
  if (meta.exceedsLimit) {
    return { ...baseResult, status: "too_many" };
  }
  if (meta.benchIndices.length === 0 && !meta.isOverPop) {
    return { ...baseResult, status: "no_bench" };
  }

  // Pinned board units remain mandatory unless there are more pinned units than targetCount
  const mandatoryIndices = meta.pinnedFieldIndices.length <= meta.targetCount
    ? meta.pinnedFieldIndices
    : [];
  const mandatorySet = new Set(mandatoryIndices);
  const optionalIndices = meta.poolIndices.filter((idx) => !mandatorySet.has(idx));
  const chooseK = meta.targetCount - mandatoryIndices.length;

  const optionalCombos = generateAegirMultisetCombinations(optionalIndices, baseState.units, chooseK);
  const combos = optionalCombos.map((opt) => [...mandatoryIndices, ...opt]);

  const groundCap = meta.groundCells.length;
  const allCells = meta.validCells;
  const rankedStage1 = [];

  for (const chosenIndices of combos) {
    // Quick terrain capacity check: melee count cannot exceed ground deployable cells
    let meleeCount = 0;
    for (const idx of chosenIndices) {
      const st = aegirGetOpStats(baseState.units[idx].opId);
      if ((st?.position || "MELEE") === "MELEE") meleeCount += 1;
    }
    if (meleeCount > groundCap) continue;

    const chosenSet = new Set(chosenIndices);
    const cand = cloneStateLite(baseState);
    const occupied = new Set();

    // Unselected pool units go to bench; pinned chosen units stay in place
    for (const idx of meta.poolIndices) {
      const u = cand.units[idx];
      if (!chosenSet.has(idx)) {
        u.zone = "bench";
        u.x = null;
        u.y = null;
        u.pinPos = false;
      } else if (u.zone !== "bench" && Number.isInteger(u.x) && Number.isInteger(u.y)) {
        const st = aegirGetOpStats(u.opId);
        if (st && aegirCanDeployAt(meta.boardMeta, st.position, u.x, u.y) && !occupied.has(`${u.x},${u.y}`)) {
          occupied.add(`${u.x},${u.y}`);
        } else {
          u.x = null;
          u.y = null;
        }
      }
    }

    // Place newly chosen units onto legal empty cells (melee first so ground cells aren't exhausted by ranged)
    const needPlace = chosenIndices
      .map((idx) => cand.units[idx])
      .filter((u) => u.zone === "bench" || !Number.isInteger(u.x) || !Number.isInteger(u.y))
      .sort((a, b) => {
        const pa = aegirGetOpStats(a.opId)?.position === "MELEE" ? 0 : 1;
        const pb = aegirGetOpStats(b.opId)?.position === "MELEE" ? 0 : 1;
        return pa - pb;
      });

    let feasible = true;
    for (const u of needPlace) {
      const pos = aegirGetOpStats(u.opId)?.position || "MELEE";
      const open = allCells.find((c) => !occupied.has(c.key) && aegirCanDeployAt(meta.boardMeta, pos, c.x, c.y));
      if (!open) {
        feasible = false;
        break;
      }
      u.zone = "board";
      u.x = open.x;
      u.y = open.y;
      occupied.add(open.key);
    }
    if (!feasible) continue;

    const clemnt = cand.units.find((u) => u.zone !== "bench" && Number.isInteger(u.x) && u.opId === AEGIR_CLEMNT_ID);
    cand.targetUid = clemnt?.uid || "";
    cand.seaborn = pickBestSeabornCell(cand, meta.boardMeta, cand.targetUid);

    const quick = optimizeAegirLayout(cand, {
      objective,
      requireSkillful,
      fast: true,
    });
    rankedStage1.push({
      chosenIndices,
      state: quick.state,
      sim: quick.sim,
      score: quick.score,
    });
  }

  if (rankedStage1.length === 0) {
    return { ...baseResult, status: "empty" };
  }

  rankedStage1.sort((a, b) => (b.score - a.score) || layoutSignature(a.state).localeCompare(layoutSignature(b.state)));

  // Stage 2: Full deterministic optimization on top 5 distinct roster subsets
  const topCandidates = rankedStage1.slice(0, 5);
  let best = null;
  for (const item of topCandidates) {
    const full = optimizeAegirLayout(item.state, {
      objective,
      requireSkillful,
      fast: false,
    });
    if (!best || full.score > best.score + 1e-9) {
      best = full;
    }
  }

  const prevBoardUids = new Set(meta.fieldIndices.map((idx) => baseState.units[idx].uid));
  const nextBoardUids = new Set(
    best.state.units
      .filter((u) => u.zone !== "bench" && Number.isInteger(u.x) && Number.isInteger(u.y))
      .map((u) => u.uid)
  );

  const movedToBoard = best.state.units
    .filter((u) => nextBoardUids.has(u.uid) && !prevBoardUids.has(u.uid))
    .map((u) => aegirGetOperator(u.opId)?.name || u.opId);
  const movedToBench = best.state.units
    .filter((u) => prevBoardUids.has(u.uid) && !nextBoardUids.has(u.uid))
    .map((u) => aegirGetOperator(u.opId)?.name || u.opId);

  const fixedOverPop = meta.isOverPop && nextBoardUids.size <= meta.maxFieldSlots;
  const improved = fixedOverPop || best.score > initScore + 1e-6;
  const now = typeof performance !== "undefined" ? performance.now() : Date.now();

  return {
    status: "ok",
    improved,
    fixedOverPop,
    state: improved ? best.state : baseState,
    sim: improved ? best.sim : initSim,
    initialSim: initSim,
    poolCount: meta.poolCount,
    targetCount: meta.targetCount,
    extraCount: meta.extraCount,
    maxExtra,
    evaluatedCombinations: rankedStage1.length,
    movedToBoard,
    movedToBench,
    elapsedMs: Math.round((now - startTime) * 10) / 10,
  };
}

/**
 * Compare 3 Aegir Fish-King Archetypes side-by-side (100% deterministic):
 * 1. Carry Single Fish-King
 * 2. Skadi Alter Single Fish-King (Inspire Focus)
 * 3. Double Fish-King (一鱼两吃 / Overall Optimum)
 */
function compareAegirStrategies(rawState, options = {}) {
  const objective = options.objective || "carry_atk";
  const requireSkillful = Boolean(options.requireSkillful);

  const carryKing = optimizeAegirLayout(rawState, {
    objective,
    requireSkillful,
    modeBias: "carry_only",
  });

  const skadiKing = optimizeAegirLayout(rawState, {
    objective,
    requireSkillful,
    modeBias: "skadi_king",
  });

  const doubleKing = optimizeAegirLayout(rawState, {
    objective,
    requireSkillful,
    modeBias: "double_king",
  });

  return [
    {
      id: "carry_only",
      title: "方案一 · 主 C 单鱼王",
      subtitle: "集中链条供主 C 吞噬",
      ...carryKing,
    },
    {
      id: "skadi_king",
      title: "方案二 · 红蒂单鱼王",
      subtitle: "红蒂吃满主链鼓舞主 C",
      ...skadiKing,
    },
    {
      id: "double_king",
      title: "方案三 · 双鱼王一鱼两吃",
      subtitle: "主 C 与红蒂共用主链/环",
      ...doubleKing,
    },
  ];
}


// --- src/aegirPresets.mjs ---

function makePresetUnit(opId, opts) {
  return aegirCreateUnit(opId, opts);
}
const AEGIR_DEFAULT_PRESET_ID = "combat_clemnt_boss";

// Presets ordered strictly from Basic -> Advanced (基础到进阶)
const AEGIR_PRESETS = [
  {
    id: "teach_chain",
    name: "教学 · 一字长蛇阵（链路定理）",
    badge: "基础教学",
    description: "串联吞噬：每个阿戈尔获得前方整条链上所有干员的纯白值攻击力与阻挡数，末端可放高攻非阿戈尔干员（如黑键）作为鱼粮。",
    state: {
      mapId: "",
      boardCols: 5,
      boardRows: 3,
      maxPopulation: 8,
      disabledCells: [],
      highCells: [],
      egirStacks: 60,
      skillfulStacks: 0,
      steadStacks: 0,
      deputStacks: 0,
      raidStacks: 0,
      strategyId: "",
      skadiSkill: "s2",
      globalCultivate: "e2_60",
      targetUid: "c_clemnt",
      seaborn: { enabled: false, x: null, y: null, freePlace: true, pinned: false },
      units: [
        makePresetUnit(AEGIR_CLEMNT_ID, { uid: "c_clemnt", x: 0, y: 1, facing: "right" }),
        makePresetUnit(AEGIR_GLADY_ID, { uid: "c_glady", x: 1, y: 1, facing: "right" }),
        makePresetUnit(AEGIR_SKADI_ID, { uid: "c_skadi", x: 2, y: 1, facing: "right" }),
        makePresetUnit(AEGIR_ULPIA_ID, { uid: "c_ulpia", x: 3, y: 1, facing: "right" }),
        makePresetUnit("char_4046_ebnhlz", { uid: "c_ebnhlz", x: 4, y: 1, facing: "right" }),
      ],
    },
  },
  {
    id: "teach_fork",
    name: "教学 · Y 型岔路（一鱼两吃）",
    badge: "基础教学",
    description: "岔路定理：克莱门莎与浊心斯卡蒂分别从上下支路汇入同一主链，双方各自吃满 乌尔比安 + 斯卡蒂 + 赫德雷，但被标记目标的盟约叠层只计算一次。",
    state: {
      mapId: "",
      boardCols: 5,
      boardRows: 3,
      maxPopulation: 8,
      disabledCells: [],
      highCells: [],
      egirStacks: 60,
      skillfulStacks: 0,
      steadStacks: 0,
      deputStacks: 0,
      raidStacks: 0,
      strategyId: "",
      skadiSkill: "s3",
      globalCultivate: "e2_60",
      targetUid: "f_clemnt",
      seaborn: { enabled: true, x: 2, y: 2, freePlace: true, pinned: false },
      units: [
        makePresetUnit(AEGIR_SKADI2_ID, { uid: "f_skadi2", x: 1, y: 0, facing: "down" }),
        makePresetUnit(AEGIR_CLEMNT_ID, { uid: "f_clemnt", x: 1, y: 2, facing: "up" }),
        makePresetUnit(AEGIR_ULPIA_ID, { uid: "f_ulpia", x: 1, y: 1, facing: "right" }),
        makePresetUnit(AEGIR_SKADI_ID, { uid: "f_skadi", x: 2, y: 1, facing: "right" }),
        makePresetUnit("char_4088_hodrer", { uid: "f_hodrer", x: 3, y: 1, facing: "right" }),
      ],
    },
  },
  {
    id: "teach_big_ring",
    name: "教学 · 4 人大环左上角鱼王",
    badge: "环论定理",
    description: "大环左上角定理：4 名阿戈尔无论顺时针还是逆时针成环，(x,y) 最靠左靠上的干员率先标记全环，环尾无法反咬环头，左上角无伤成为鱼王。",
    state: {
      mapId: "",
      boardCols: 4,
      boardRows: 3,
      maxPopulation: 8,
      disabledCells: [],
      highCells: [],
      egirStacks: 60,
      skillfulStacks: 0,
      steadStacks: 0,
      deputStacks: 0,
      raidStacks: 0,
      strategyId: "",
      skadiSkill: "s2",
      globalCultivate: "e2_60",
      targetUid: "b_clemnt",
      seaborn: { enabled: false, x: null, y: null, freePlace: true, pinned: false },
      units: [
        makePresetUnit(AEGIR_CLEMNT_ID, { uid: "b_clemnt", x: 1, y: 0, facing: "right" }),
        makePresetUnit(AEGIR_ULPIA_ID, { uid: "b_ulpia", x: 2, y: 0, facing: "down" }),
        makePresetUnit(AEGIR_SKADI_ID, { uid: "b_skadi", x: 2, y: 1, facing: "left" }),
        makePresetUnit(AEGIR_MIZUKI_ID, { uid: "b_mizuki", x: 1, y: 1, facing: "up" }),
      ],
    },
  },
  {
    id: "teach_ring_inout",
    name: "教学 · 环内外定理（双鱼王一鱼两吃）",
    badge: "核心定理",
    description: "《简明阿戈尔站位学》核心阵型：4 人闭环居中，浊心斯卡蒂在下方外接、克莱门莎锁在右侧外接，两者均 0 伤吃满全环，海嗣落于空位延伸鼓舞直达克莱门莎。",
    state: {
      mapId: "",
      boardCols: 5,
      boardRows: 3,
      maxPopulation: 8,
      disabledCells: [],
      highCells: [],
      egirStacks: 80,
      skillfulStacks: 40,
      steadStacks: 0,
      deputStacks: 0,
      raidStacks: 0,
      strategyId: "",
      skadiSkill: "s3",
      globalCultivate: "e2_60",
      targetUid: "r_clemnt",
      seaborn: { enabled: true, x: 2, y: 2, freePlace: true, pinned: false },
      units: [
        makePresetUnit(AEGIR_SKADI2_ID, { uid: "r_skadi2", x: 1, y: 2, facing: "up" }),
        makePresetUnit(AEGIR_GHOST2_ID, { uid: "r_ghost2", x: 1, y: 0, facing: "right" }),
        makePresetUnit(AEGIR_SKADI_ID, { uid: "r_skadi", x: 2, y: 0, facing: "down" }),
        makePresetUnit(AEGIR_ULPIA_ID, { uid: "r_ulpia", x: 2, y: 1, facing: "left" }),
        makePresetUnit(AEGIR_MIZUKI_ID, { uid: "r_mizuki", x: 1, y: 1, facing: "up" }),
        makePresetUnit(AEGIR_CLEMNT_ID, { uid: "r_clemnt", x: 3, y: 1, facing: "left", pinPos: true, pinFacing: false }),
      ],
    },
  },
  {
    id: "combat_clemnt_boss",
    name: "实战 · 克莱门莎锁右侧打 Boss",
    badge: "实战寻优",
    description: "克莱门莎锁定右侧地面格打 Boss，8 人满编含红蒂（海嗣）、乌尔比安、深巡、水月、归溟幽灵鲨、斯卡蒂、佩佩；可一键寻优自动构建「双鱼王接环 + 海嗣延伸 + 灵巧 8 格」。",
    state: {
      mapId: "05",
      boardCols: 9,
      boardRows: 4,
      maxPopulation: 8,
      disabledCells: [],
      highCells: [],
      egirStacks: 120,
      skillfulStacks: 45,
      steadStacks: 0,
      deputStacks: 0,
      raidStacks: 0,
      strategyId: "",
      skadiSkill: "s3",
      globalCultivate: "e2_60",
      targetUid: "p_clemnt",
      seaborn: { enabled: true, x: 5, y: 1, freePlace: true, pinned: false },
      units: [
        makePresetUnit(AEGIR_CLEMNT_ID, { uid: "p_clemnt", x: 7, y: 3, facing: "right", pinPos: true, pinFacing: false }),
        makePresetUnit(AEGIR_SKADI2_ID, { uid: "p_skadi2", x: 4, y: 1, facing: "down" }),
        makePresetUnit(AEGIR_ULPIA_ID, { uid: "p_ulpia", x: 5, y: 3, facing: "right" }),
        makePresetUnit(AEGIR_SKADI_ID, { uid: "p_skadi", x: 6, y: 3, facing: "left" }),
        makePresetUnit(AEGIR_MIZUKI_ID, { uid: "p_mizuki", x: 4, y: 3, facing: "right" }),
        makePresetUnit(AEGIR_UDFLOW_ID, { uid: "p_udflow", x: 4, y: 2, facing: "down" }),
        makePresetUnit(AEGIR_GHOST2_ID, { uid: "p_ghost2", x: 5, y: 2, facing: "down" }),
        makePresetUnit("char_4058_pepe", { uid: "p_pepe", x: 6, y: 2, facing: "right" }),
      ],
    },
  },
  {
    id: "combat_gladiia_swap",
    name: "实战 · 歌蕾蒂娅【猎人战法】换人阵",
    badge: "策略换人",
    description: "6 阿戈尔开启【猎人战法】，前 3 名阵亡阿戈尔从整备区自右向左召唤地形合法的阿戈尔替补（高台自动跳过近战，寻找最右远程）。拖动整备区卡片或调高层数观察临界点！",
    state: {
      mapId: "09",
      boardCols: 9,
      boardRows: 4,
      maxPopulation: 8,
      disabledCells: [],
      highCells: [],
      egirStacks: 30,
      skillfulStacks: 40,
      steadStacks: 0,
      deputStacks: 0,
      raidStacks: 0,
      strategyId: "band_egir",
      skadiSkill: "s2",
      globalCultivate: "e2_60",
      targetUid: "g_clemnt",
      seaborn: { enabled: false, x: null, y: null, freePlace: true, pinned: false },
      units: [
        makePresetUnit(AEGIR_CLEMNT_ID, { uid: "g_clemnt", x: 6, y: 0, facing: "left", pinPos: true }),
        makePresetUnit(AEGIR_GHOST_ID, { uid: "g_ghost", x: 5, y: 0, facing: "left" }),
        makePresetUnit(AEGIR_GLADY_ID, { uid: "g_glady", x: 4, y: 0, facing: "down" }),
        makePresetUnit(AEGIR_GHOST2_ID, { uid: "g_ghost2", x: 4, y: 1, facing: "down" }),
        makePresetUnit(AEGIR_CUTTLE_ID, { uid: "g_cuttle", x: 4, y: 2, facing: "left" }),
        makePresetUnit(AEGIR_SKADI_ID, { uid: "g_skadi", x: 3, y: 2, facing: "up" }),
        // Bench (left -> right; rightmost is summoned first!)
        makePresetUnit(AEGIR_MIZUKI_ID, { uid: "g_b_mizuki", zone: "bench" }),
        makePresetUnit(AEGIR_UDFLOW_ID, { uid: "g_b_udflow", zone: "bench" }),
        makePresetUnit(AEGIR_ULPIA_ID, { uid: "g_b_ulpia", zone: "bench" }),
        makePresetUnit(AEGIR_SKADI2_ID, { uid: "g_b_skadi2", zone: "bench" }),
      ],
    },
  },
];


// --- src/controls.mjs ---
const CONTROL_ICONS = {
  chevron: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 4 4 4-4"/></svg>',
  search: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="6.8" cy="6.8" r="4"/><path d="m10 10 3.2 3.2"/></svg>',
  clear: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg>',
  check: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8 3 3 6-6"/></svg>',
};
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function bindToolTopbar(noticeId) {
  const topbar = document.getElementById("app-topbar");
  if (!topbar) return;
  const progress = topbar.querySelector(".topbar-progress");
  const notice = document.getElementById(noticeId);
  let frame = 0;

  function sync() {
    frame = 0;
    const { scrollY, innerHeight } = window;
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;
    topbar.classList.toggle("is-scrolled", scrollY > 8);
    if (progress) progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    document.body.style.setProperty("--tool-topbar-height", `${topbar.offsetHeight}px`);
    notice?.style.setProperty("--topbar-bottom", `${topbar.getBoundingClientRect().bottom}px`);
  }

  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(sync);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(schedule);
    observer.observe(topbar);
    observer.observe(topbar.parentElement);
  }
  sync();
}
function renderSearchField(id, label, value = "") {
  return `
    <div class="search-field">
      <span class="search-icon">${CONTROL_ICONS.search}</span>
      <input id="${id}" class="input" type="search" aria-label="${label}" placeholder="${label}"
        autocomplete="off" value="${escapeHtml(value)}" />
      <button type="button" class="search-clear" data-clear-search aria-label="清空搜索" ${value ? "" : "hidden"}>
        ${CONTROL_ICONS.clear}
      </button>
    </div>`;
}
function renderNumberField(id, binding, value, min, max, label, disabled = false, placeholder = "") {
  return `<input id="${id}" class="input number-field" type="text" inputmode="numeric" autocomplete="off"
    role="spinbutton" aria-label="${label}" aria-valuemin="${min}" aria-valuemax="${max}"
    ${value == null ? "" : `aria-valuenow="${value}"`}
    data-number="${binding}" data-min="${min}" data-max="${max}" value="${value ?? ""}"
    ${placeholder ? `placeholder="${escapeHtml(placeholder)}"` : ""} ${disabled ? "disabled" : ""} />`;
}
function renderStepper(id, binding, value, min, max, label, compact = false) {
  const step = (delta, symbol, disabled, verb) => `
    <button type="button" data-action="step-number" data-delta="${delta}" data-field="${id}"
      aria-label="${verb}${label}" ${disabled ? "disabled" : ""}>${symbol}</button>`;
  return `
    <div class="stepper ${compact ? "stepper-compact" : ""}">
      ${step(-1, "−", value <= min, "减少")}
      ${renderNumberField(id, binding, value, min, max, label)}
      ${step(1, "+", value >= max, "增加")}
    </div>`;
}
function renderDisclosure(key, label, open, body) {
  return `
    <div class="disclosure" data-disclosure="${key}" data-open="${open}">
      <button type="button" id="fold-${key}" class="disclosure-trigger" data-action="toggle-disclosure"
        aria-controls="panel-${key}" aria-expanded="${open}">
        <span>${label}</span>${CONTROL_ICONS.chevron}
      </button>
      <div class="disclosure-panel" id="panel-${key}" role="region" aria-labelledby="fold-${key}" ${open ? "" : "inert"}>
        <div class="disclosure-clip"><div class="disclosure-body">${body}</div></div>
      </div>
    </div>`;
}

const customSelects = new Map();
let openSelect = null;
function renderCustomSelect(id, label, value, options, { search = false, change = id, placeholder = "请选择", triggerContent, disabled = false } = {}) {
  const normalized = options.map(([id, label, group = "", keywords = "", icon = ""]) => ({ id, label, group, keywords, icon }));
  const selected = normalized.find((option) => option.id === String(value));
  customSelects.set(id, { options: normalized, selected, search, change });
  return `<button type="button" id="${id}" class="${triggerContent ? "select-trigger equip-slot-trigger" : "select-trigger"}" data-custom-select
    aria-label="${escapeHtml(selected ? `${label}：${selected.label}` : label)}" aria-haspopup="listbox"
    aria-expanded="false" aria-controls="control-options" ${disabled ? "disabled" : ""}>
    ${triggerContent ?? `<span>${escapeHtml(selected?.label || placeholder)}</span>${CONTROL_ICONS.chevron}`}
  </button>`;
}
function closeCustomSelect(restoreFocus = false) {
  if (!openSelect) return;
  const { trigger, panel } = openSelect;
  openSelect = null;
  panel.remove();
  trigger.setAttribute("aria-expanded", "false");
  if (restoreFocus && trigger.isConnected) trigger.focus({ preventScroll: true });
}

function positionCustomSelect() {
  if (!openSelect) return;
  const { trigger, panel } = openSelect;
  const viewport = window.visualViewport;
  const left = viewport?.offsetLeft ?? 0;
  const top = viewport?.offsetTop ?? 0;
  const right = left + (viewport?.width ?? document.documentElement.clientWidth);
  const bottom = top + (viewport?.height ?? document.documentElement.clientHeight);
  const anchor = trigger.getBoundingClientRect();
  if (anchor.bottom <= top || anchor.top >= bottom) {
    closeCustomSelect();
    return;
  }

  const gap = 6;
  const margin = 8;
  const width = Math.min(Math.max(anchor.width, 220), right - left - margin * 2);
  const below = bottom - anchor.bottom - margin - gap;
  const above = anchor.top - top - margin - gap;
  const upwards = below < 300 && above > below;
  Object.assign(panel.style, {
    width: `${width}px`,
    left: `${Math.max(left + margin, Math.min(anchor.left, right - margin - width))}px`,
    maxHeight: `${Math.max(0, Math.min(320, upwards ? above : below))}px`,
    top: upwards ? "auto" : `${anchor.bottom + gap}px`,
    bottom: upwards ? `${document.documentElement.clientHeight - anchor.top + gap}px` : "auto",
  });
  panel.dataset.direction = upwards ? "up" : "down";
}

function markCustomOption(index, scroll = true) {
  const { list, focus, visible } = openSelect;
  openSelect.index = index;
  list.querySelector(".is-current")?.classList.remove("is-current");
  if (!visible[index]) {
    focus.removeAttribute("aria-activedescendant");
    return;
  }
  const option = list.children.length ? document.getElementById(`control-option-${index}`) : null;
  if (!option) return;
  option.classList.add("is-current");
  focus.setAttribute("aria-activedescendant", option.id);
  if (!scroll) return;
  const bounds = list.getBoundingClientRect();
  const item = option.getBoundingClientRect();
  if (item.top < bounds.top) list.scrollTop -= bounds.top - item.top;
  if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom;
}

function filterCustomOptions() {
  const { config, list, search } = openSelect;
  const query = (search?.value || "").trim().toLowerCase();
  const visible = config.options.filter(({ label, keywords, group }) =>
    `${label} ${keywords} ${group}`.toLowerCase().includes(query)
  );
  openSelect.visible = visible;
  const groups = new Map();
  visible.forEach((option, index) => {
    const selected = option === config.selected;
    const items = groups.get(option.group) || [];
    items.push(`<div class="select-option" id="control-option-${index}" role="option"
      data-option-index="${index}" aria-selected="${selected}">
      <span class="select-option-label">${option.icon ? `<img src="${escapeHtml(option.icon)}" alt="" width="26" height="26" loading="lazy">` : ""}${escapeHtml(option.label)}</span>${selected ? CONTROL_ICONS.check : ""}
    </div>`);
    groups.set(option.group, items);
  });
  list.innerHTML = [...groups].map(([group, items]) => group
    ? `<div role="group" aria-label="${escapeHtml(group)}"><div class="select-group" aria-hidden="true">${escapeHtml(group)}</div>${items.join("")}</div>`
    : items.join("")).join("") || '<div class="select-empty" role="status">没有匹配的选项</div>';
  list.scrollTop = 0;
  positionCustomSelect();
  if (openSelect) markCustomOption(visible.length ? Math.max(0, visible.indexOf(config.selected)) : -1);
}
function bindCustomSelects(root, onChange) {
  function open(trigger, initialKey) {
    if (openSelect?.trigger === trigger) {
      closeCustomSelect(true);
      return;
    }
    closeCustomSelect();
    const config = customSelects.get(trigger.id);
    const panel = document.createElement("div");
    panel.className = "select-panel";
    panel.innerHTML = `
      ${config.search ? renderSearchField("control-search", "搜索选项") : ""}
      <div id="control-options" class="select-options" role="listbox" tabindex="-1"
        aria-label="${escapeHtml(trigger.getAttribute("aria-label"))}"></div>`;
    (trigger.closest("dialog[open]") ?? document.body).append(panel);
    const list = panel.querySelector(".select-options");
    const search = panel.querySelector("input");
    const focus = search || list;
    if (search) {
      search.setAttribute("role", "combobox");
      search.setAttribute("aria-expanded", "true");
      search.setAttribute("aria-autocomplete", "list");
      search.setAttribute("aria-controls", list.id);
    }
    openSelect = { config, trigger, panel, list, search, focus, visible: [], index: -1 };
    trigger.setAttribute("aria-expanded", "true");
    filterCustomOptions();
    if (!openSelect) return;
    if (initialKey === "ArrowUp" && !config.selected) markCustomOption(openSelect.visible.length - 1);
    focus.focus({ preventScroll: true });
  }

  function choose(index) {
    const { config, visible } = openSelect;
    if (!visible[index]) return;
    const { id } = visible[index];
    closeCustomSelect(true);
    if (id !== config.selected?.id) onChange(config.change, id);
  }

  root.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-custom-select]");
    if (trigger) open(trigger);
  });
  root.addEventListener("keydown", (event) => {
    const trigger = event.target.closest("[data-custom-select]");
    if (trigger && ["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      open(trigger, event.key);
    }
  });
  document.addEventListener("input", (event) => {
    if (openSelect && event.target === openSelect.search) {
      openSelect.panel.querySelector("[data-clear-search]").hidden = !event.target.value;
      if (!event.isComposing) filterCustomOptions();
    }
  });
  document.addEventListener("compositionend", (event) => {
    if (openSelect && event.target === openSelect.search) filterCustomOptions();
  });
  document.addEventListener("pointerdown", (event) => {
    if (openSelect && !openSelect.panel.contains(event.target) && !openSelect.trigger.contains(event.target)) {
      closeCustomSelect();
    }
  });
  document.addEventListener("click", (event) => {
    if (!openSelect?.panel.contains(event.target)) return;
    if (event.target.closest("[data-clear-search]")) {
      openSelect.search.value = "";
      openSelect.search.focus();
      openSelect.search.dispatchEvent(new Event("input", { bubbles: true }));
    }
    const option = event.target.closest("[data-option-index]");
    if (option) choose(Number(option.dataset.optionIndex));
  });
  document.addEventListener("keydown", (event) => {
    if (!openSelect || event.isComposing) return;
    const { index, visible } = openSelect;
    if (event.key === "Tab") {
      closeCustomSelect(true);
      return;
    }
    if (!["ArrowUp", "ArrowDown", "Enter", "Escape"].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "Escape") closeCustomSelect(true);
    if (event.key === "Enter") choose(index);
    if (visible.length && event.key === "ArrowUp") markCustomOption(Math.max(0, index - 1));
    if (visible.length && event.key === "ArrowDown") markCustomOption(Math.min(visible.length - 1, index + 1));
  });

  window.addEventListener("resize", positionCustomSelect);
  window.addEventListener("scroll", (event) => {
    if (openSelect && !openSelect.panel.contains(event.target)) positionCustomSelect();
  }, true);
  window.visualViewport?.addEventListener("resize", positionCustomSelect);
  window.visualViewport?.addEventListener("scroll", positionCustomSelect);
}


// --- src/toolShell.mjs ---

// Only the outer document adds history entries. A frame keeps its real URL
// for sharing and for the existing hash-based configuration readers.
function setToolUrl(url, push = false) {
  const host = window.frameElement?.toolHost;
  if (push && !host) history.pushState(null, "", url);
  else history.replaceState(history.state, "", url);
  host?.sync(location.href, push);
}
function openTool(url) {
  if (!window.frameElement?.toolHost?.open(new URL(url, location.href))) location.assign(url);
}

// Phone layout is opt-in. Each embedded tool owns its view state across redraws.
const phoneQuery = "(max-width: 640px), (max-width: 940px) and (max-height: 540px) and (pointer: coarse)";
function phoneButton(label, click, cls = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "phone-btn " + cls;
  button.textContent = label;
  button.addEventListener("click", click);
  return button;
}
function phoneRow(cls, ...nodes) {
  const row = document.createElement("div");
  row.className = "phone-row " + cls;
  row.append(...nodes);
  return row;
}

function phoneHeader(bar, getDoc) {
  const menu = bar.querySelector(".topbar-inner");
  const title = phoneButton("", toggle, "phone-title");
  const more = phoneButton("•••", toggle);
  more.setAttribute("aria-label", "更多操作");
  const share = phoneButton("分享", () => bar.querySelector('[data-action="share-config"]')?.click());
  const strip = phoneRow("phone-strip", title, share, more);
  const help = phoneRow("phone-help", ...["常见问题","问题反馈"].map((name, i) =>
    phoneButton(name, () => {
      close();
      getDoc()?.getElementById(i ? "feedback-open" : "faq-open")?.click();
    })));
  function close() {
    bar.classList.remove("phone-expanded");
    title.setAttribute("aria-expanded","false");
    more.setAttribute("aria-expanded","false");
  }
  function toggle() {
    if (bar.classList.contains("phone-expanded")) return close();
    bar.classList.add("phone-expanded");
    title.setAttribute("aria-expanded","true");
    more.setAttribute("aria-expanded","true");
  }
  function sync() {
    title.textContent = (bar.querySelector('[aria-current="page"]')?.textContent || "构想预演") + " ▾";
    share.hidden = !bar.querySelector('[data-action="share-config"]');
    close();
  }
  menu.addEventListener("click", e => { if (e.target.closest("a,[data-action]")) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  window.addEventListener("blur", close);
  const mq = matchMedia(phoneQuery);
  function refresh() {
    if (mq.matches) {
      bar.classList.add("phone-header");
      bar.prepend(strip);
      menu.append(help);
      sync();
    } else {
      strip.remove();
      help.remove();
      bar.classList.remove("phone-header","phone-expanded");
    }
  }
  mq.addListener(refresh);
  refresh();
  return sync;
}
const phoneView = {
  panel: "", cell: null, moving: "", zoom: false, tab: "lineup",
  bind(render) {
    if (this.media) return this.media.matches;
    this.media = matchMedia(phoneQuery);
    const update = () => {
      document.body.classList.toggle("phone", this.media.matches);
      this.close();
      this.zoom = false;
      this.drag = false;
      const footer = document.querySelector(".reference-footer");
      if (!footer) return;
      footer.querySelector(".phone-sources")?.remove();
      if (this.media.matches) {
        const sources = phoneButton(footer.querySelector("h2")?.textContent + " ▾", () => {
          sources.setAttribute("aria-expanded", footer.classList.toggle("phone-expanded"));
        }, "phone-sources");
        sources.setAttribute("aria-expanded", footer.classList.contains("phone-expanded"));
        footer.prepend(sources);
      } else footer.classList.remove("phone-expanded");
    };
    this.media.addListener(() => { update(); render(); });
    update();
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && this.panel && !document.querySelector("dialog[open],.select-panel")) this.close();
    });
    return this.media.matches;
  },
  close() {
    document.querySelector(".phone-open")?.classList.remove("phone-open");
    this.cover?.remove();
    this.cover = null;
    if (this.opener?.isConnected) this.opener.focus({ preventScroll: true });
    this.opener = null;
    this.last = null;
    this.lastScroll = 0;
    document.body.classList.remove("phone-locked","phone-moving");
    this.panel = "";
    this.cell = null;
    this.moving = "";
  },
  open(selector, name) {
    this.close();
    this.panel = selector;
    this.opener = document.activeElement;
    const done = phoneButton("完成", () => this.close(), "phone-accent");
    this.cover = phoneRow("phone-cover", phoneRow("phone-sheet-title", name, done));
    this.cover.addEventListener("click", e => { if (e.target === this.cover) this.close(); });
    document.body.append(this.cover);
    document.body.classList.add("phone-locked");
    this.restore();
    done.focus({preventScroll:true});
  },
  restore() {
    if (!this.panel) return;
    const panel = document.querySelector(this.panel);
    if (!panel) return this.close();
    panel.classList.add("phone-open");
    if (panel !== this.last) {
      panel.scrollTop = this.lastScroll;
      panel.addEventListener("scroll", () => { this.lastScroll = panel.scrollTop; });
      this.last = panel;
    }
  },
  sheet(label, selector, name = label) {
    return phoneButton(label, () => this.open(selector, name));
  },
  results(selector, value, ...actions) {
    const detail = this.sheet(value + "  ›", selector, "计算明细");
    detail.classList.add("phone-value");
    return phoneRow("phone-dock", detail, ...actions);
  },
  tapCell(el, x, y, move) {
    if (!this.media?.matches || !el.hasAttribute("data-drop-cell")) return false;
    if (this.moving) {
      const uid = this.moving;
      this.close();
      move(uid, "board", x, y);
      return true;
    }
    if (el.dataset.dragUid || el.classList.contains("is-seaborn-solo")) return false;
    this.open(".picker-panel", "部署至 (" + (x+1) + ", " + (y+1) + ")");
    this.cell = {x,y};
    return true;
  },
  board(render, move, round, redraw) {
    if (!this.bind(render)) return;
    const board = document.querySelector(".board-card");
    const find = s => board.querySelector(s);
    const grid = find(".board-grid");
    const cols = Number(grid.style.getPropertyValue("--board-columns"));
    if (cols > 4) board.classList.add("phone-dense");
    const current = document.querySelector(".preset-chip.is-active");
    const preset = current?.textContent.replace(current.querySelector(".aegir-preset-badge")?.textContent || "", "").trim() || "自定义阵容";
    const settings = this.sheet(preset + " ▾", ".settings-card", "阵容与设置");

    const well = find(".board-well");
    const options = phoneButton(this.tools ? "收起 ▴" : "棋盘 ▾", () => {
      board.classList.toggle("phone-tools");
      this.tools = board.classList.contains("phone-tools");
      options.textContent = this.tools ? "收起 ▴" : "棋盘 ▾";
      redraw?.();
    });
    board.classList.toggle("phone-tools", !!this.tools);
    board.prepend(phoneRow("phone-context", settings, this.sheet(round ? "第 " + round + " 回合 · 设置" : "模拟设置", ".settings-card")));
    const pop = find(".pop-badge");
    const toolbar = find(".board-toolbar");
    const drag = phoneButton(this.drag ? "停止拖动" : "拖动排阵", () => {
      this.drag = !this.drag;
      board.classList.toggle("phone-drag", this.drag);
      drag.setAttribute("aria-pressed", this.drag);
      drag.textContent = this.drag ? "停止拖动" : "拖动排阵";
    });
    board.classList.toggle("phone-drag", !!this.drag);
    drag.setAttribute("aria-pressed", !!this.drag);
    toolbar.append(drag);
    const zoom = phoneButton(this.zoom ? "总览" : "放大", () => {
      this.zoom = !this.zoom;
      board.classList.toggle("phone-zoom", this.zoom);
      zoom.textContent = this.zoom ? "总览" : "放大";
      redraw?.();
    });
    board.classList.toggle("phone-zoom", this.zoom);
    const undo = find('[data-action="undo-board"]');
    const row = phoneRow("phone-map", options, pop.cloneNode(true), zoom, phoneButton("撤销", () => undo.click()));
    row.lastChild.disabled = undo.disabled;
    well.before(row);
    const add = this.sheet("＋ 添加干员", ".picker-panel", "加入整备区");
    board.classList.toggle("phone-bonds", !!this.bonds);
    const more = phoneButton(this.bonds ? "收起盟约" : "全部盟约", () => {
      this.bonds = board.classList.toggle("phone-bonds");
      more.textContent = board.classList.contains("phone-bonds") ? "收起盟约" : "全部盟约";
    });
    const bonds = find(".covenant-bar");
    if (bonds) well.after(bonds);
    else more.hidden = true;
    for (const strip of well.querySelectorAll(".bench-section")) {
      if (!strip.querySelector("[data-drag-uid]")) strip.classList.add("phone-empty");
    }
    const strip = well.querySelector(".bench-section");
    const quick = phoneRow("phone-quick", add, more);
    if (!well.querySelector(".bench-section [data-drag-uid]")) quick.prepend("整备区");
    if (strip) strip.before(quick);
    else well.append(quick);
    const selected = find(".board-cell.is-selected, .unit-chip.is-selected");
    const unit = selected?.closest("[data-drag-uid]");
    if (unit) {
      const uid = unit.dataset.dragUid;
      const name = unit.querySelector(".cell-unit-name")?.textContent || selected.textContent.trim();
      const configure = this.sheet(name + " · 配置 ›", ".col-inspector", "干员配置");
      const actions = phoneRow("phone-unit", configure);
      const rotate = unit.querySelector(".facing-badge");
      if (rotate) actions.append(phoneButton("转向", () => rotate.click()));
      actions.append(phoneButton("移位", () => {
        this.moving = uid;
        document.body.classList.add("phone-moving");
      }));
      if (rotate) actions.append(phoneButton("撤回", () => move(uid, "bench")));
      quick.before(actions);
    }
    if (this.moving) this.close();
    const gain = document.querySelector(".hero-plus-num")?.textContent.trim();
    const atk = document.querySelector(".aegir-kpi-number")?.textContent;
    const bond = document.querySelector(".activation-line span")?.textContent.match(/「(.+?)」/)?.[1];
    const label = gain ? (bond || "本回合") + " " + gain + " 层" : atk ? "攻击 " + atk : "计算明细";
    const optimize = find('[data-action="optimize-board"]');
    const run = phoneButton("优化站位", () => optimize.click(), "phone-accent");
    run.disabled = optimize.disabled;
    const dock = this.results(".col-results", label, this.sheet("明细", ".col-results", "计算明细"), run);
    board.append(dock, phoneRow("phone-cancel", "点选目标格移动或互换", phoneButton("取消", () => this.close())));
    this.restore();
  }
};
function initToolShell() {
  const bar = document.getElementById("app-topbar");
  if (!bar) return false;
  if (!/^https?:$/.test(location.protocol)) {
    phoneHeader(bar, () => document);
    return false;
  }
  if (window !== window.top) {
    if (window.frameElement?.toolHost) {
      document.body.classList.add("tool-content");
      bar.querySelector("#visit-counter")?.remove();
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => window.frameElement?.toolHost.ready()); else setTimeout(() => window.frameElement?.toolHost.ready(), 0);
    }
    return false;
  }

  const nav = bar.querySelector(".ark-mode-nav");
  const links = [...nav.querySelectorAll("a")];
  const tools = new Map(links.map(link => [link.pathname, link]));
  const directory = new URL("./", location.href).pathname;
  const key = url => url.pathname === directory ? directory + "index.html" : url.pathname;
  if (!tools.has(key(location))) return false;

  const viewport = document.createElement("div");
  viewport.className = "tool-viewport";
  const status = document.createElement("div");
  status.className = "tool-loading";
  status.setAttribute("role", "status");
  viewport.append(status);
  document.body.className = "tool-shell";
  document.body.replaceChildren(bar, viewport);

  const frames = new Map();
  let active;
  const syncPhone = phoneHeader(bar, () => active?.frame.contentDocument);
  function syncTheme() {
    for (const { frame } of frames.values()) {
      const root = frame.contentDocument?.documentElement;
      if (root) root.dataset.theme = document.documentElement.dataset.theme;
    }
  }
  new MutationObserver(syncTheme).observe(document.documentElement, {
    attributes: true, attributeFilter: ["data-theme"],
  });

  function updateBar() {
    const { frame, ready } = active;
    const doc = frame.contentDocument;
    const source = ready && doc?.getElementById("app-topbar");
    status.hidden = !!source;
    const label = frame.title;
    status.textContent = ready ? "工具加载失败，请刷新重试" : `正在加载${label}…`;
    document.title = source ? doc.title : `构想预演 · ${label}`;
    bar.querySelector(".brand-meta").textContent = source
      ? source.querySelector(".brand-meta").textContent : `卫戍协议·规程 · ${label}`;
    bar.querySelector(".topbar-actions")?.remove();
    const actions = source && source.querySelector(".topbar-actions");
    if (actions) {
      const copy = actions.cloneNode(true);
      copy.addEventListener("click", event => {
        const button = event.target.closest("[data-action]");
        if (button) actions.querySelector(`[data-action="${button.dataset.action}"]`)?.click();
      });
      bar.querySelector(".topbar-utilities").before(copy);
    }
    syncPhone();
    syncTheme();
    syncProgress();
  }

  function syncProgress() {
    const source = active.frame.contentDocument?.getElementById("app-topbar");
    bar.classList.toggle("is-scrolled", !!source?.classList.contains("is-scrolled"));
    bar.querySelector(".topbar-progress").style.transform =
      source?.querySelector(".topbar-progress").style.transform || "scaleX(0)";
  }

  function follow(event) {
    const link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || link.target || link.hasAttribute("download")) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || !tools.has(key(url))) return;
    if (event.currentTarget !== nav && key(url) === key(active.url)) return;
    event.preventDefault();
    show(url, event.currentTarget === nav ? "tab" : "link");
  }

  function createTool(url) {
    const frame = document.createElement("iframe");
    frame.title = tools.get(key(url)).textContent;
    const entry = { frame, url, ready: false };
    frames.set(key(url), entry);
    frame.toolHost = {
      sync(href, push) {
        entry.url = new URL(href);
        if (entry === active) history[push ? "pushState" : "replaceState"](null, "", href);
      },
      open(target) {
        if (entry !== active || target.origin !== location.origin || !tools.has(key(target))) return false;
        show(target, "link");
        return true;
      },
    };
    frame.toolHost.ready = () => {
      if (entry.ready) return;
      entry.ready = true;
      const doc = frame.contentDocument;
      doc?.addEventListener("click", follow);
      const source = doc?.getElementById("app-topbar");
      if (source) {
        new MutationObserver(() => {
          if (entry === active) syncProgress();
        }).observe(source, { attributes: true, subtree: true, attributeFilter: ["class", "style"] });
      }
      if (entry === active) updateBar();
    };
    frame.addEventListener("load", () => {
      frame.toolHost.ready();
      const doc = frame.contentDocument;
      const root = doc?.querySelector('[id$="-interface"]');
      if (!root || root.querySelector(".board-card, .db-curator, .surface-card")) return;
      const error = doc.createElement("p");
      error.className = "warn-banner";
      error.setAttribute("role", "alert");
      error.textContent = "工具未能启动，请刷新页面或尝试更新浏览器。";
      root.prepend(error);
    }, { once: true });
    frame.src = url.href;
    viewport.append(frame);
    return entry;
  }

  function show(url, mode) {
    const path = key(url);
    let entry = frames.get(path);
    if (mode === "tab") {
      if (entry) url = entry.url;
      else if (active?.ready) {
        const target = [...active.frame.contentDocument.querySelectorAll(".ark-mode-nav a")]
          .find(link => link.pathname === path);
        if (target?.hash) url = new URL(target.href);
      }
    }
    if (mode !== "history" && location.href !== url.href) history.pushState(null, "", url);
    if (active && active !== entry) active.frame.hidden = true;
    // A new explicit configuration can arrive while a tool is still loading.
    if (entry && entry.url.href !== url.href && (!entry.ready || entry.url.search !== url.search)) {
      entry.frame.remove();
      entry = null;
    }
    active = entry || createTool(url);
    active.frame.hidden = false;
    for (const link of links) {
      if (link.pathname === path) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    if (entry && (entry.url.href !== url.href || (mode === "link" && url.hash && !url.hash.startsWith("#cfg=")))) {
      const win = entry.frame.contentWindow;
      const oldURL = entry.url.href;
      entry.url = url;
      win.history.replaceState(null, "", url);
      win.dispatchEvent(new win.HashChangeEvent("hashchange", { oldURL, newURL: url.href }));
    }
    updateBar();
  }

  nav.addEventListener("click", follow);
  window.addEventListener("popstate", () => show(new URL(location.href), "history"));
  show(new URL(location.href), "history");
  return true;
}

if (document.currentScript?.defer && initToolShell()) return;

// --- src/aegirApp.mjs ---









const AEGIR_LOCAL_KEY = "arkwei_aegir_workspace_v1";
const AEGIR_SAVED_PRESETS_KEY = "arkwei_aegir_presets_v1";
const AEGIR_MAX_UNDO_STEPS = 40;

const AEGIR_ICONS = {
  up: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3M4 7l4-4 4 4"/></svg>`,
  right: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`,
  down: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v10M4 9l4 4 4-4"/></svg>`,
  left: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8H3M7 4L3 8l4 4"/></svg>`,
  pin: `<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9.8 1.6a1 1 0 0 1 1.4 0l3.2 3.2a1 1 0 0 1-.2 1.6l-2.3 1.2-1.8 1.8.4 2.6a.8.8 0 0 1-1.3.7L6.7 10.2 3 14l-.9-.9 3.8-3.7-2.5-2.5a.8.8 0 0 1 .7-1.3l2.6.4 1.8-1.8 1.3-2.6z"/></svg>`,
  spark: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.5l1.6 3.9 3.9 1.6-3.9 1.6L8 12.5 6.4 8.6 2.5 7l3.9-1.6L8 1.5z"/><path d="M12.5 11.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/></svg>`,
  compare: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="1.8" y="3" width="4.4" height="10" rx="1"/><rect x="9.8" y="3" width="4.4" height="10" rx="1"/><path d="M6.2 8h3.6"/></svg>`,
  undo: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5H10a3.5 3.5 0 1 1 0 7H7.5"/><path d="M6.8 4L4.2 6.5 6.8 9"/></svg>`,
  book: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M8 4C6 2.5 4 2.5 1.5 3v9c2.5-.5 4.5-.5 6.5 1 2-1.5 4-1.5 6.5-1V3C12 2.5 10 2.5 8 4v9"/></svg>`,
  rotate: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8a5 5 0 1 1-1.5-3.6L13 6"/><path d="M13 2.5V6H9.5"/></svg>`,
  trash: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5h11M5.5 4.5V3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5M4 4.5l.7 9a1.5 1.5 0 0 0 1.5 1.4h3.6a1.5 1.5 0 0 0 1.5-1.4l.7-9"/></svg>`,
  block: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M3.8 3.8l8.4 8.4"/></svg>`,
};

function aegirDeepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function aegirFormatNum(val) {
  return Math.round(Number(val) || 0).toLocaleString("zh-CN");
}

function aegirFormatPct(val) {
  return `${Math.round((Number(val) || 0) * 100)}%`;
}

function getDefaultAegirPreset() {
  return AEGIR_PRESETS.find((p) => p.id === AEGIR_DEFAULT_PRESET_ID) || AEGIR_PRESETS[0];
}

function renderAegirBattlefieldTerrain(terrain) {
  if (terrain.elevated) return `<span class="high-tile" aria-hidden="true">${terrain.label}</span>`;
  if (terrain.mark) return `<span class="terrain-mark" aria-hidden="true">${terrain.mark}</span>`;
  return "";
}

function renderAegirBattlefieldDevices(map) {
  if (!map?.devices) return "";
  return [...map.devices].map((tile) => {
    const terrain = BATTLEFIELD_TERRAIN[tile];
    if (!terrain?.label) return '<div class="battlefield-device-slot" aria-hidden="true"></div>';
    return `<div class="battlefield-device-slot" role="img" aria-label="${escapeHtml(terrain.label)}" title="${escapeHtml(terrain.label)}">
      ${renderAegirBattlefieldTerrain(terrain)}
    </div>`;
  }).join("");
}

function findClemntUid(units) {
  return (units || []).find((u) => u.zone === "board" && Number.isInteger(u.x) && Number.isInteger(u.y) && u.opId === AEGIR_CLEMNT_ID)?.uid || "";
}

/**
 * Strictly enforce Seaborn <-> Skadi Alter binding on state:
 * Seaborn is on the board if and only if Skadi Alter is placed on the board.
 */
function syncSeabornWithSkadi(state) {
  const bm = aegirGetBoardMeta(state);
  const placedUnits = (state.units || []).filter(
    (u) => u.zone !== "bench" && Number.isInteger(u.x) && Number.isInteger(u.y)
  );
  const hasSkadiOnBoard = placedUnits.some((u) => u.opId === AEGIR_SKADI2_ID);
  if (!hasSkadiOnBoard) {
    state.seaborn = { enabled: false, x: null, y: null, freePlace: true, pinned: false };
    return state;
  }

  const opKeys = new Set(placedUnits.map((u) => `${u.x},${u.y}`));
  const sb = state.seaborn && typeof state.seaborn === "object" ? state.seaborn : {};
  const validPinned =
    Boolean(sb.pinned) &&
    Number.isInteger(sb.x) &&
    Number.isInteger(sb.y) &&
    sb.x >= 0 &&
    sb.x < bm.cols &&
    sb.y >= 0 &&
    sb.y < bm.rows &&
    !bm.disabledSet.has(`${sb.x},${sb.y}`) &&
    !opKeys.has(`${sb.x},${sb.y}`);

  if (validPinned) {
    state.seaborn = { enabled: true, x: sb.x, y: sb.y, freePlace: true, pinned: true };
  } else {
    state.seaborn = pickBestSeabornCell(
      { ...state, seaborn: { enabled: true, x: null, y: null, freePlace: true, pinned: false } },
      bm,
      findClemntUid(state.units)
    );
  }
  return state;
}
function normalizeAegirState(raw) {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.units)) {
    return syncSeabornWithSkadi(aegirDeepClone(getDefaultAegirPreset().state));
  }
  const map = raw.mapId ? getBattlefieldMap(raw.mapId) : null;
  const boardCols = map ? map.cols : aegirClampInt(raw.boardCols, 2, 8, 5);
  const boardRows = map ? map.rows : aegirClampInt(raw.boardRows, 2, 8, 4);
  const maxPopulation = aegirClampInt(raw.maxPopulation, 1, AEGIR_MAX_POPULATION, AEGIR_DEFAULT_POPULATION);
  const disabledCells = map
    ? [...map.disabledCells]
    : (Array.isArray(raw.disabledCells) ? raw.disabledCells.filter((k) => typeof k === "string" && /^[0-7],[0-7]$/.test(k)) : []);
  const highCells = map
    ? [...map.highCells]
    : (Array.isArray(raw.highCells) ? raw.highCells.filter((k) => typeof k === "string" && /^[0-7],[0-7]$/.test(k)) : []);

  const boardMeta = { map, cols: boardCols, rows: boardRows, disabledSet: new Set(disabledCells), highSet: new Set(highCells) };
  const usedUids = new Set();
  const occupied = new Set();
  const units = [];

  for (const item of raw.units) {
    const op = aegirGetOperator(item?.opId);
    const st = aegirGetOpStats(item?.opId);
    if (!op || !st) continue;
    let uid = typeof item.uid === "string" && item.uid ? item.uid : `u_${units.length + 1}`;
    while (usedUids.has(uid)) uid += "_";
    usedUids.add(uid);

    const quality = item.quality === "initial" ? "initial" : "elite";
    const zone = item.zone === "bench" ? "bench" : "board";
    let x = Number.isInteger(item.x) ? item.x : null;
    let y = Number.isInteger(item.y) ? item.y : null;

    if (zone === "board") {
      if (x === null || y === null || !aegirCanDeployAt(boardMeta, st.position, x, y) || occupied.has(`${x},${y}`)) {
        // Keep unplaced board units in 待摆放干员 (zone: "board", x: null, y: null) — aligned with Stack Calculator!
        x = null;
        y = null;
      } else {
        occupied.add(`${x},${y}`);
      }
    } else {
      x = null;
      y = null;
    }

    const isCore = AEGIR_CORE_SET.has(op.id);
    const maxModLv = getMaxModuleLevel(op.tier, quality === "elite" ? "elite" : "normal");
    const validMod = isCore && item.moduleCode && st.mods.some((m) => m.code === item.moduleCode)
      ? item.moduleCode
      : null;

    units.push({
      uid,
      opId: op.id,
      quality,
      zone,
      x,
      y,
      facing: Object.prototype.hasOwnProperty.call(AEGIR_DIRECTIONS, item.facing) ? item.facing : "right",
      cultivate: Object.prototype.hasOwnProperty.call(CULTIVATE_PRESETS, item.cultivate) ? item.cultivate : "e2_60",
      potential: isCore ? aegirClampInt(item.potential, 1, 6, 1) : 1,
      moduleCode: validMod,
      moduleLevel: validMod ? aegirClampInt(item.moduleLevel, 0, maxModLv, 0) : 0,
      equipment: Array.isArray(item.equipment) ? item.equipment.filter((id) => AEGIR_EQUIP_MAP.has(id)).slice(0, 2) : [],
      pinPos: zone === "board" && x !== null && y !== null ? Boolean(item.pinPos) : false,
      pinFacing: Boolean(item.pinFacing),
      traitAtkScale: typeof item.traitAtkScale === "number" && item.traitAtkScale > 0 ? item.traitAtkScale : 1,
    });
  }

  const rawSeaborn = raw.seaborn && typeof raw.seaborn === "object" ? raw.seaborn : {};
  let sx = Number.isInteger(rawSeaborn.x) && rawSeaborn.x >= 0 && rawSeaborn.x < boardCols ? rawSeaborn.x : null;
  let sy = Number.isInteger(rawSeaborn.y) && rawSeaborn.y >= 0 && rawSeaborn.y < boardRows ? rawSeaborn.y : null;
  let sPinned = Boolean(rawSeaborn.pinned);
  if (sx !== null && sy !== null && (occupied.has(`${sx},${sy}`) || boardMeta.disabledSet.has(`${sx},${sy}`))) {
    sx = null;
    sy = null;
    sPinned = false;
  }

  const normalized = {
    mapId: map ? map.id : "",
    boardCols,
    boardRows,
    maxPopulation,
    disabledCells,
    highCells,
    egirStacks: aegirClampInt(raw.egirStacks, 0, AEGIR_MAX_STACKS, 120),
    skillfulStacks: aegirClampInt(raw.skillfulStacks, 0, AEGIR_MAX_STACKS, 40),
    deputStacks: aegirClampInt(raw.deputStacks, 0, AEGIR_MAX_STACKS, 0),
    steadStacks: aegirClampInt(raw.steadStacks, 0, AEGIR_MAX_STACKS, 0),
    kjeragStacks: aegirClampInt(raw.kjeragStacks, 0, 999, 0),
    victoriaStacks: aegirClampInt(raw.victoriaStacks, 0, 999, 0),
    cold: raw.cold === "none" ? "none" : "cold",
    raidStacks: aegirClampInt(raw.raidStacks, 0, AEGIR_MAX_STACKS, 0),
    strategyId: AEGIR_STRATEGY_MAP.has(raw.strategyId) ? raw.strategyId : "",
    cetsyrSkill: raw.cetsyrSkill === "s3" ? "s3" : "s2",
    skadiSkill: raw.skadiSkill === "s3" ? "s3" : "s2",
    globalCultivate: Object.prototype.hasOwnProperty.call(CULTIVATE_PRESETS, raw.globalCultivate) ? raw.globalCultivate : "e2_60",
    targetUid: findClemntUid(units),
    seaborn: {
      enabled: Boolean(rawSeaborn.enabled),
      x: sx,
      y: sy,
      freePlace: true,
      pinned: sPinned,
    },
    units,
  };

  return syncSeabornWithSkadi(normalized);
}
function encodeAegirShareConfig(state) {
  const payload = JSON.stringify({ v: 1, kind: "aegir", state });
  const bytes = new TextEncoder().encode(payload);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function decodeAegirShareConfig(token) {
  if (typeof token !== "string" || !token) throw new Error("Empty share token");
  const normalized = token.replace(/-/g, "+").replace(/_/g, "/");
  const pad = normalized.length % 4 ? "=".repeat(4 - (normalized.length % 4)) : "";
  const binary = atob(normalized + pad);
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  const parsed = JSON.parse(new TextDecoder().decode(bytes));
  return normalizeAegirState(parsed?.state || parsed);
}

// =========================================================================
// Browser App State & Controller
// =========================================================================
if (typeof document !== "undefined") {
  let savedPresets = (() => {
    try {
      const raw = JSON.parse(window.localStorage.getItem(AEGIR_SAVED_PRESETS_KEY) || "[]");
      return Array.isArray(raw) ? raw.filter((p) => p?.id && p?.name && p?.state) : [];
    } catch {
      return [];
    }
  })();

  function loadInitialAegirState() {
    const defaultPreset = getDefaultAegirPreset();
    const hash = window.location.hash || "";
    if (hash.startsWith("#cfg=")) {
      try {
        return { state: decodeAegirShareConfig(hash.slice(5)), presetId: "", toast: "已载入分享的阿戈尔配置。" };
      } catch {
        return { state: normalizeAegirState(defaultPreset.state), presetId: defaultPreset.id, toast: "分享链接解析失败，已载入默认实战预设。" };
      }
    }
    try {
      const stored = JSON.parse(window.localStorage.getItem(AEGIR_LOCAL_KEY) || "null");
      if (stored?.state) {
        return { state: normalizeAegirState(stored.state), presetId: stored.presetId || "", toast: "" };
      }
    } catch {
      // Fallback to default preset
    }
    return { state: normalizeAegirState(defaultPreset.state), presetId: defaultPreset.id, toast: "" };
  }

  const initialBoot = loadInitialAegirState();
  let aegirState = initialBoot.state;

  const ui = {
    activePresetId: initialBoot.presetId,
    selectedUid: findClemntUid(aegirState.units) || aegirState.units[0]?.uid || "",
    hoverUid: "",
    objective: "carry_atk",
    requireSkillful: true,
    terrainEditMode: false,
    layers: {
      chains: true,
      orderPin: true,
      status: true,
      auras: true,
    },
    showMoreSettings: false,
    showSettlement: true,
    showCarryMath: false,
    catalogFilter: "aegir",
    catalogBond: "",
    catalogQuery: "",
    comparison: null,
    optNotice: "",
    optTone: "ok",
    optPending: false,
    toast: initialBoot.toast,
    manualShareUrl: "",
    presetDialogMode: "save",
    presetDeleteId: "",
  };

  // Multi-step undo history (aligned with Stack Calculator)
  const undoStack = [];
  let lastCommittedJson = JSON.stringify(aegirState);
  let lastCommittedMeta = { selectedUid: ui.selectedUid, activePresetId: ui.activePresetId };

  function syncUndoBaseline() {
    lastCommittedJson = JSON.stringify(aegirState);
    lastCommittedMeta = { selectedUid: ui.selectedUid, activePresetId: ui.activePresetId };
  }

  function commitState({ recordUndo = true } = {}) {
    aegirState = normalizeAegirState(aegirState);
    const nextJson = JSON.stringify(aegirState);
    if (recordUndo && nextJson !== lastCommittedJson) {
      undoStack.push({
        stateJson: lastCommittedJson,
        selectedUid: lastCommittedMeta.selectedUid,
        activePresetId: lastCommittedMeta.activePresetId,
      });
      if (undoStack.length > AEGIR_MAX_UNDO_STEPS) undoStack.shift();
    }
    syncUndoBaseline();
    persistWorkspace();
  }

  function undoLastChange() {
    if (!undoStack.length || ui.optPending) return false;
    const prev = undoStack.pop();
    aegirState = normalizeAegirState(JSON.parse(prev.stateJson));
    ui.activePresetId = prev.activePresetId || "";
    ui.selectedUid = aegirState.units.some((u) => u.uid === prev.selectedUid)
      ? prev.selectedUid
      : (findClemntUid(aegirState.units) || aegirState.units[0]?.uid || "");
    ui.terrainEditMode = false;
    ui.optNotice = "";
    ui.optTone = "ok";
    ui.comparison = null;
    ui.toast = "已撤销上一步操作。";
    commitState({ recordUndo: false });
    renderApp();
    return true;
  }

  function persistWorkspace() {
    try {
      window.localStorage.setItem(AEGIR_LOCAL_KEY, JSON.stringify({
        state: aegirState,
        presetId: ui.activePresetId,
      }));
    } catch {
      // Ignore storage quota failures
    }
  }

  function persistSavedPresets() {
    try {
      window.localStorage.setItem(AEGIR_SAVED_PRESETS_KEY, JSON.stringify(savedPresets));
    } catch {
      // Ignore storage errors
    }
  }

  // Lazy inline encyclopedia modal loader (identical to Stack Calculator)
  let dbReferenceLoad;
  function loadDbReferences() {
    if (!dbReferenceLoad) {
      dbReferenceLoad = new Promise((resolve, reject) => {
        if (typeof window.openArkWeiDbReference === "function") {
          resolve(window.openArkWeiDbReference);
          return;
        }
        const sourceEl = document.querySelector("[data-db-source]");
        if (!sourceEl?.dataset.dbSource) {
          reject(new Error("Database source missing"));
          return;
        }
        const script = document.createElement("script");
        script.src = sourceEl.dataset.dbSource;
        script.onload = () => {
          if (typeof window.openArkWeiDbReference === "function") resolve(window.openArkWeiDbReference);
          else reject(new Error("Database reference handler unavailable"));
        };
        script.onerror = () => {
          script.remove();
          reject(new Error("Database bundle unavailable"));
        };
        document.head.append(script);
      }).catch((error) => {
        dbReferenceLoad = null;
        throw error;
      });
    }
    return dbReferenceLoad;
  }

  async function openDbReference(trigger) {
    if (trigger.hasAttribute("aria-busy")) return;
    trigger.setAttribute("aria-busy", "true");
    try {
      const open = await loadDbReferences();
      if (trigger.isConnected && !open(trigger.dataset.dbRef, trigger)) {
        showToast("规程数据库未收录这条记录。");
      }
    } catch {
      showToast("详情暂时无法加载，请重试。");
    } finally {
      trigger.removeAttribute("aria-busy");
    }
  }

  function showToast(msg, manualUrl = "") {
    ui.toast = msg;
    ui.manualShareUrl = manualUrl;
    renderNotice();
  }

  function renderNotice() {
    const el = document.getElementById("aegir-notice");
    if (!el) return;
    if (!ui.toast) {
      el.innerHTML = "";
      return;
    }
    el.innerHTML = `<div class="toast">
      <div class="toast-row">
        <span>${escapeHtml(ui.toast)}</span>
        <button type="button" class="btn btn-sm" data-action="dismiss-toast" aria-label="关闭提示">关闭</button>
      </div>
      ${ui.manualShareUrl ? `<input id="aegir-share-url" class="input" type="text" readonly value="${escapeHtml(ui.manualShareUrl)}" aria-label="分享链接" />` : ""}
    </div>`;
  }

  function findFirstLegalEmptyCell(position, boardMeta, occupiedSet) {
    for (let y = 0; y < boardMeta.rows; y++) {
      for (let x = 0; x < boardMeta.cols; x++) {
        const key = `${x},${y}`;
        if (occupiedSet.has(key)) continue;
        if (aegirCanDeployAt(boardMeta, position, x, y)) return { x, y };
      }
    }
    return null;
  }

  function switchMapOrSize(mapId, cols = 5, rows = 4) {
    const prevMeta = aegirGetBoardMeta(aegirState);
    const map = mapId ? getBattlefieldMap(mapId) : null;
    aegirState.mapId = map ? map.id : "";
    aegirState.boardCols = map ? map.cols : aegirClampInt(cols, 2, 8, 5);
    aegirState.boardRows = map ? map.rows : aegirClampInt(rows, 2, 8, 4);
    aegirState.disabledCells = map ? [...map.disabledCells] : [];
    aegirState.highCells = map ? [...map.highCells] : [];

    const nextMeta = aegirGetBoardMeta(aegirState);
    const occupied = new Set();
    const displaced = [];
    for (const u of aegirState.units) {
      if (u.zone !== "board" || !Number.isInteger(u.x) || !Number.isInteger(u.y)) continue;
      const st = aegirGetOpStats(u.opId);
      const pos = st?.position || "MELEE";
      if (aegirCanDeployAt(nextMeta, pos, u.x, u.y) && !occupied.has(`${u.x},${u.y}`)) {
        occupied.add(`${u.x},${u.y}`);
      } else {
        displaced.push(u);
      }
    }
    for (const u of displaced) {
      const st = aegirGetOpStats(u.opId);
      const slot = findFirstLegalEmptyCell(st?.position || "MELEE", nextMeta, occupied);
      if (slot) {
        u.x = slot.x;
        u.y = slot.y;
        occupied.add(`${slot.x},${slot.y}`);
      } else {
        u.x = null;
        u.y = null;
        u.pinPos = false;
      }
    }
    aegirState.seaborn.pinned = false;
    ui.terrainEditMode = false;
    ui.activePresetId = "";
    ui.comparison = null;
    ui.optNotice = "";
    if (prevMeta.cols !== nextMeta.cols || prevMeta.rows !== nextMeta.rows || map) {
      showToast(map ? `已切换至 ${map.name}（${map.cols}×${map.rows}）` : `已切换至自定义棋盘 ${aegirState.boardCols}×${aegirState.boardRows}`);
    }
    commitState();
    renderApp();
  }

  function addOperatorToLineup(opId, preferredCell = null) {
    const st = aegirGetOpStats(opId);
    if (!st) return;
    const bm = aegirGetBoardMeta(aegirState);

    let zone = "bench";
    let x = null;
    let y = null;

    if (preferredCell) {
      if (!aegirCanDeployAt(bm, st.position, preferredCell.x, preferredCell.y)) {
        showToast(aegirIsCellElevated(bm, preferredCell.x, preferredCell.y) ? "近战干员不可部署于高台！" : "该格子不可部署。");
        return;
      }
      const hasOccupant = aegirState.units.some(
        (u) => u.zone === "board" && u.x === preferredCell.x && u.y === preferredCell.y
      );
      if (hasOccupant) return;
      zone = "board";
      x = preferredCell.x;
      y = preferredCell.y;
      if (aegirState.seaborn.enabled && aegirState.seaborn.x === x && aegirState.seaborn.y === y) {
        aegirState.seaborn.pinned = false;
      }
    }

    const created = aegirCreateUnit(opId, {
      zone,
      x,
      y,
      cultivate: aegirState.globalCultivate,
    });
    if (!created) return;
    aegirState.units.push(created);
    ui.selectedUid = created.uid;
    ui.activePresetId = "";
    ui.optNotice = "";
    ui.comparison = null;
    commitState();
    renderApp();
  }

  function moveOrSwapUnit(uid, targetZone, x = null, y = null, occupantUid = "") {
    const bm = aegirGetBoardMeta(aegirState);
    const srcUnit = aegirState.units.find((u) => u.uid === uid);
    if (!srcUnit) return;
    if (occupantUid === uid) return;
    if (srcUnit.zone === targetZone && srcUnit.x === x && srcUnit.y === y && !occupantUid) return;

    const srcPos = aegirGetOpStats(srcUnit.opId)?.position || "MELEE";

    // Reorder within bench when dragging a bench unit onto another bench unit
    if (srcUnit.zone === "bench" && targetZone === "bench" && occupantUid) {
      const fromIdx = aegirState.units.findIndex((u) => u.uid === uid);
      const toIdx = aegirState.units.findIndex((u) => u.uid === occupantUid);
      if (fromIdx >= 0 && toIdx >= 0 && fromIdx !== toIdx) {
        aegirState.units.splice(fromIdx, 1);
        const insertAt = aegirState.units.findIndex((u) => u.uid === occupantUid);
        aegirState.units.splice(insertAt, 0, srcUnit);
        ui.selectedUid = uid;
        ui.activePresetId = "";
        ui.optNotice = "";
        commitState();
        renderApp();
      }
      return;
    }

    if (x !== null && y !== null) {
      if (!aegirCanDeployAt(bm, srcPos, x, y)) {
        showToast(aegirIsCellElevated(bm, x, y) ? "近战干员不可部署于高台！" : "该格子不可部署。");
        return;
      }
      const hasSeabornHere = aegirState.seaborn.enabled && aegirState.seaborn.x === x && aegirState.seaborn.y === y;
      const occupant = aegirState.units.find((u) => u.zone === "board" && u.x === x && u.y === y && u.uid !== uid);

      if (hasSeabornHere && !occupant) {
        if (srcUnit.zone === "board" && srcUnit.x !== null && srcUnit.y !== null) {
          const ox = srcUnit.x;
          const oy = srcUnit.y;
          srcUnit.x = x;
          srcUnit.y = y;
          aegirState.seaborn.x = ox;
          aegirState.seaborn.y = oy;
        } else {
          srcUnit.zone = "board";
          srcUnit.x = x;
          srcUnit.y = y;
          aegirState.seaborn.pinned = false;
        }
      } else if (occupant) {
        if (srcUnit.zone === "board" && srcUnit.x !== null && srcUnit.y !== null) {
          const occPos = aegirGetOpStats(occupant.opId)?.position || "MELEE";
          if (!aegirCanDeployAt(bm, occPos, srcUnit.x, srcUnit.y)) {
            showToast("互换失败：目标干员无法部署于原格子地形。");
            return;
          }
          const ox = srcUnit.x;
          const oy = srcUnit.y;
          srcUnit.x = x;
          srcUnit.y = y;
          occupant.x = ox;
          occupant.y = oy;
        } else {
          const prevZone = srcUnit.zone;
          srcUnit.zone = "board";
          srcUnit.x = x;
          srcUnit.y = y;
          occupant.zone = prevZone;
          occupant.x = null;
          occupant.y = null;
          occupant.pinPos = false;
        }
      } else {
        srcUnit.zone = "board";
        srcUnit.x = x;
        srcUnit.y = y;
      }
    } else {
      // Moving to bench or unplaced staging strip
      const occupant = occupantUid ? aegirState.units.find((u) => u.uid === occupantUid) : null;
      if (occupant && occupant !== srcUnit) {
        const prevZone = srcUnit.zone;
        const prevX = srcUnit.x;
        const prevY = srcUnit.y;
        if (prevZone === "board" && prevX !== null && prevY !== null) {
          const occPos = aegirGetOpStats(occupant.opId)?.position || "MELEE";
          if (!aegirCanDeployAt(bm, occPos, prevX, prevY)) {
            showToast("互换失败：目标干员无法部署于原格子地形。");
            return;
          }
          occupant.zone = "board";
          occupant.x = prevX;
          occupant.y = prevY;
        } else {
          occupant.zone = prevZone;
          occupant.x = null;
          occupant.y = null;
          occupant.pinPos = false;
        }
      }
      srcUnit.zone = targetZone;
      srcUnit.x = null;
      srcUnit.y = null;
      srcUnit.pinPos = false;
    }

    ui.selectedUid = uid;
    ui.activePresetId = "";
    ui.optNotice = "";
    ui.comparison = null;
    commitState();
    renderApp();
  }

  function moveSeabornToCell(cx, cy) {
    const bm = aegirGetBoardMeta(aegirState);
    if (!aegirState.seaborn.enabled) return;
    if (bm.disabledSet.has(`${cx},${cy}`)) {
      showToast("不可部署格无法放置海嗣。");
      return;
    }
    const occupant = aegirState.units.find((u) => u.zone === "board" && u.x === cx && u.y === cy);
    if (occupant) {
      const oldSx = aegirState.seaborn.x;
      const oldSy = aegirState.seaborn.y;
      const occPos = aegirGetOpStats(occupant.opId)?.position || "MELEE";
      if (oldSx !== null && oldSy !== null && aegirCanDeployAt(bm, occPos, oldSx, oldSy)) {
        occupant.x = oldSx;
        occupant.y = oldSy;
        aegirState.seaborn.x = cx;
        aegirState.seaborn.y = cy;
        aegirState.seaborn.pinned = true;
        showToast(`已互换海嗣与${aegirGetOperator(occupant.opId)?.name || "干员"}的位置。`);
        commitState();
        renderApp();
      } else {
        showToast("海嗣不可与其他干员重叠，请拖拽至空闲可部署格。");
      }
      return;
    }
    aegirState.seaborn.x = cx;
    aegirState.seaborn.y = cy;
    aegirState.seaborn.pinned = true;
    showToast("已将海嗣移动至新位置。");
    commitState();
    renderApp();
  }

  function renderBattlefieldDialog() {
    const dialog = document.getElementById("battlefield-dialog");
    if (!dialog) return;
    const gallery = dialog.querySelector(".battlefield-gallery");
    const footer = dialog.querySelector(".battlefield-dialog-footer");

    gallery.innerHTML = BATTLEFIELD_MAPS.map((m) => `
      <button type="button" class="battlefield-choice" aria-pressed="${getBattlefieldMap(aegirState.mapId)?.baseId === m.id}"
        data-action="select-map" data-map-id="${m.id}">
        <img src="./assets/battlefields/${m.preview}.svg" alt="${escapeHtml(m.name)}" loading="lazy" />
        <span>${escapeHtml(m.name)} · ${m.cols}×${m.rows}</span>
      </button>
    `).join("");

    footer.innerHTML = `
      <button type="button" class="btn btn-sm" data-action="select-map" data-map-id=""
        aria-pressed="${!aegirState.mapId}">自定义棋盘</button>
    `;
  }

  function renderPresetStrip() {
    const userChips = savedPresets.map((p) => `
      <span class="aegir-saved-chip-wrap">
        <button type="button" class="preset-chip is-user ${ui.activePresetId === p.id ? "is-active" : ""}"
          data-action="load-saved-preset" data-preset-id="${escapeHtml(p.id)}"
          aria-pressed="${ui.activePresetId === p.id}"><span class="preset-tag">我的</span>${escapeHtml(p.name)}</button>
        <button type="button" class="aegir-chip-del" data-action="open-delete-preset"
          data-preset-id="${escapeHtml(p.id)}" aria-label="删除预设 ${escapeHtml(p.name)}" title="删除预设">×</button>
      </span>
    `).join("");

    const builtInChips = AEGIR_PRESETS.map((p) => `
      <button type="button" class="preset-chip ${ui.activePresetId === p.id ? "is-active" : ""}"
        data-action="load-preset" data-preset-id="${p.id}" title="${escapeHtml(p.description)}"
        aria-pressed="${ui.activePresetId === p.id}">
        <span class="aegir-preset-badge">${escapeHtml(p.badge)}</span>
        <span>${escapeHtml(p.name)}</span>
      </button>
    `).join("");

    return `
      <div class="card-header"><h2 class="card-title">阵容预设</h2></div>
      <div class="preset-strip" role="group" aria-label="阵容预设">${userChips}${builtInChips}</div>
    `;
  }

  function formatEgirHint(sim) {
    const pct = Math.round((0.35 + 0.01 * aegirState.egirStacks) * 100);
    return sim.egirActive ? `血量 +${pct}%` : `未激活（+${pct}%）`;
  }

  function formatSkillfulHint(sim) {
    const rangeTxt = aegirState.skillfulStacks >= 40 ? "周围 8 格" : "周围 4 格";
    const spd = 10 + aegirState.skillfulStacks;
    return sim.skillfulActive ? `${rangeTxt} · +${spd}速` : `未激活 · ${rangeTxt} +${spd}速`;
  }

  function renderPactControl(sim, key) {
    const bond = sim.bondStatus[key + "Ship"];
    if (!bond.active && !sim.boardUnits.some(u => u.isoBonds.has(bond.id))) return "";
    const field = key + "Stacks";
    return `<div class="aegir-pact-row${key === "kjerag" ? " aegir-ctrl-item" : ""}">
      <label class="field-label" for="${field}-num">${bond.name}层数 · ${bond.count}人${bond.active ? "" : "（未激活）"}</label>
      <div class="range-with-number">
        <input type="range" min="0" max="999" value="${sim[field]}" data-range="${field}" aria-label="${bond.name}层数" />
        <input type="number" class="input range-number" id="${field}-num" min="0" max="999" value="${sim[field]}" data-num="${field}" />
      </div>
      ${key === "kjerag" ? `</div>
    <div class="aegir-ctrl-item aegir-cold">
      <span class="field-label">木桩状态</span>
      <div class="seg-group" role="group" aria-label="木桩状态">
        ${["cold","none"].map(mode => `<button type="button" class="seg-btn ${sim.cold === mode ? "is-active" : ""}" data-action="set-cold" data-mode="${mode}">${mode === "cold" ? "持续寒冷" : "无寒冷"}</button>`).join("")}
      </div>` : `<small>携装成员增伤 · 六维每件加攻 40%，进阶加攻 80%</small>`}
    </div>`;
  }

  function renderControlStrip(sim) {
    const strategyOptions = AEGIR_STRATEGIES.map((s) => [s.id, s.name, "", s.description]);
    const cultivateOptions = AEGIR_CULTIVATE_OPTIONS.map((c) => [c.id, c.label]);

    return `
      <section class="surface-card settings-card aegir-control-strip">
        ${renderPresetStrip()}
        <div class="aegir-control-grid">
          <div class="aegir-ctrl-item aegir-ctrl-pop">
            <label class="field-label" for="inp-pop">人口上限</label>
            ${renderStepper("inp-pop", "maxPopulation", sim.maxPopulation, 1, AEGIR_MAX_POPULATION, "人口上限")}
          </div>

          <div class="aegir-ctrl-item aegir-ctrl-stacks">
            <div class="aegir-label-row">
              <label class="field-label" for="aegir-stacks-num">阿戈尔层数 (0~999)</label>
              <span class="aegir-mini-hint ${sim.egirActive ? "is-active-hint" : ""}" id="aegir-egir-hp-hint">${formatEgirHint(sim)}</span>
            </div>
            <div class="range-with-number">
              <input id="aegir-stacks-range" type="range" min="0" max="999" step="1" value="${aegirState.egirStacks}" data-range="egirStacks" aria-label="阿戈尔层数滑块" />
              <input id="aegir-stacks-num" type="number" class="input range-number" min="0" max="999" value="${aegirState.egirStacks}" data-num="egirStacks" />
            </div>
          </div>

          <div class="aegir-ctrl-item">
            <div class="aegir-label-row">
              <label class="field-label" for="aegir-skillful-num">灵巧层数 (0~999)</label>
              <span class="aegir-range-pill ${sim.skillfulActive && aegirState.skillfulStacks >= 40 ? "is-wide" : ""} ${sim.skillfulActive ? "" : "is-inactive"}" id="aegir-skillful-hint">
                ${formatSkillfulHint(sim)}
              </span>
            </div>
            <div class="range-with-number">
              <input id="aegir-skillful-range" type="range" min="0" max="999" step="1" value="${aegirState.skillfulStacks}" data-range="skillfulStacks" aria-label="灵巧层数滑块" />
              <input id="aegir-skillful-num" type="number" class="input range-number" min="0" max="999" value="${aegirState.skillfulStacks}" data-num="skillfulStacks" />
            </div>
          </div>

          ${renderPactControl(sim, "kjerag")}
          <div class="aegir-ctrl-item aegir-strategy">
            <span class="field-label">开局策略</span>
            ${renderCustomSelect("sel-strategyId", "开局策略", aegirState.strategyId, strategyOptions, { change: "strategyId" })}
          </div>

          <div class="aegir-ctrl-item aegir-skadi-capsule">
            <span class="field-label">浊心斯卡蒂设置</span>
            <div class="aegir-skadi-row">
              <div class="seg-group" role="group" aria-label="红蒂技能">
                <button type="button" class="seg-btn ${aegirState.skadiSkill === "s2" ? "is-active" : ""}" data-action="set-skadi-skill" data-skill="s2">S2 45%</button>
                <button type="button" class="seg-btn ${aegirState.skadiSkill === "s3" ? "is-active" : ""}" data-action="set-skadi-skill" data-skill="s3">S3 80%</button>
              </div>
            </div>
          </div>
          <div class="aegir-ctrl-item aegir-skadi-capsule">
            <span class="field-label">魔王设置</span>
            <div class="aegir-skadi-row">
              <div class="seg-group" role="group" aria-label="魔王技能">
                ${["s2", "s3"].map(skill => `<button type="button" class="seg-btn ${aegirState.cetsyrSkill === skill ? "is-active" : ""}" aria-pressed="${aegirState.cetsyrSkill === skill}" data-action="set-cetsyr-skill" data-skill="${skill}" title="普通 65% · 精锐 80%">${skill === "s2" ? "S2 攻击" : "S3 生命"}</button>`).join("")}
              </div>
            </div>
          </div>
        </div>

        ${renderPactControl(sim, "victoria")}
        <div class="aegir-action-bar">
          <div class="aegir-opt-controls">
            <div class="seg-group" role="group" aria-label="优化目标">
              <button type="button" class="seg-btn ${ui.objective === "carry_atk" ? "is-active" : ""}" data-action="set-objective" data-obj="carry_atk">克莱门莎总攻最大</button>
              <button type="button" class="seg-btn ${ui.objective === "carry_dps" ? "is-active" : ""}" data-action="set-objective" data-obj="carry_dps">DPS最大</button>
              <button type="button" class="seg-btn ${ui.objective === "team_atk" ? "is-active" : ""}" data-action="set-objective" data-obj="team_atk">全队总攻最大</button>
            </div>
            <label class="aegir-check">
              <input type="checkbox" data-toggle="requireSkillful" ${ui.requireSkillful ? "checked" : ""} />
              <span>必须吃到灵巧</span>
            </label>
            <button type="button" class="btn btn-sm" data-action="toggle-more-settings" aria-expanded="${ui.showMoreSettings}">进阶参数 ${ui.showMoreSettings ? "‹" : "›"}</button>
            ${ui.showMoreSettings ? `
              <div class="aegir-more-bar">
                <label class="aegir-inline-field" for="aegir-stead-num">
                  <span>坚守层数</span>
                  <input id="aegir-stead-num" type="number" class="input aegir-more-num" min="0" max="999" value="${aegirState.steadStacks}" data-num="steadStacks" />
                </label>
                <label class="aegir-inline-field" for="aegir-deput-num">
                  <span>助力层数</span>
                  <input id="aegir-deput-num" type="number" class="input aegir-more-num" min="0" max="999" value="${aegirState.deputStacks}" data-num="deputStacks" />
                </label>
                <div class="aegir-inline-field aegir-inline-select">
                  <span>全局默认练度</span>
                  ${renderCustomSelect("sel-globalCultivate", "全局默认练度", aegirState.globalCultivate, cultivateOptions, { change: "globalCultivate" })}
                </div>
              </div>
            ` : ""}
          </div>
          <div class="aegir-opt-buttons">
            <button type="button" class="btn btn-sm" data-action="compare-strategies">${AEGIR_ICONS.compare} 鱼王方案对比</button>
          </div>
        </div>
      </section>
    `;
  }

  function renderComparisonPanel() {
    if (!ui.comparison) return "";
    const cards = ui.comparison.map((item, idx) => {
      const tr = item.sim.targetReport;
      const dps = computeAegirClemntDps(item.sim);
      const total = tr ? aegirFormatNum(tr.effectiveTotalAtk) : "已离场";
      const devour = tr ? aegirFormatNum(tr.devourFinalAtk) : "0";
      const inspire = tr ? aegirFormatNum(tr.inspireReceived) : "0";
      const skillfulTag = tr?.hasSkillful ? `<span class="aegir-tag is-mint">灵巧 +${tr.skillfulAspdReceived}</span>` : `<span class="aegir-tag">无灵巧</span>`;
      const skadi = item.sim.skadiDetails[0];
      return `
        <div class="aegir-compare-card ${idx === 2 ? "is-best" : ""}">
          <div class="aegir-compare-head">
            <div>
              <strong>${escapeHtml(item.title)}</strong>
              <div class="aegir-compare-sub">${escapeHtml(item.subtitle)}</div>
            </div>
            <span class="aegir-compare-time">${item.elapsedMs}ms</span>
          </div>
          <div class="aegir-compare-kpi">${ui.objective === "carry_dps" && dps ? aegirFormatNum(dps.dps) : total}</div>
          <div class="aegir-compare-meta">
            ${dps ? `<span>木桩 DPS ${aegirFormatNum(dps.dps)}</span>` : ""}
            <span>总攻 ${total}</span>
            <span>吞噬 +${devour}</span>
            <span>鼓舞 +${inspire}</span>
            ${skadi ? `<span>红蒂吞噬 +${aegirFormatNum(skadi.devourAtk)}</span>` : ""}
            ${skillfulTag}
          </div>
          <button type="button" class="btn btn-sm ${idx === 2 ? "btn-primary" : ""}" data-action="apply-compare" data-compare-idx="${idx}">应用此站位</button>
        </div>
      `;
    }).join("");

    return `
      <section class="surface-card aegir-compare-panel">
        <div class="aegir-panel-head">
          <h2 class="card-title">鱼王方案对比（单鱼王 vs 红蒂鱼王 vs 双鱼王一鱼两吃）</h2>
          <button type="button" class="btn btn-sm" data-action="close-compare">收起对比</button>
        </div>
        <div class="aegir-compare-grid">${cards}</div>
      </section>
    `;
  }

  function renderBondPills(sim) {
    const keys = ["egirShip", "skillfulShip", "kjeragShip", "victoriaShip", "steadShip", "suntShip", "maniShip", "docShip", "deputShip", "emptyShip", "raidShip", "indomShip", "soloShip"];
    const badges = keys.map((id) => {
      const bs = sim.bondStatus[id];
      if (!bs || (bs.count === 0 && id !== "egirShip" && id !== "skillfulShip")) return "";
      const tier = id === "egirShip"
        ? (sim.egirSixActive ? 2 : bs.active ? 1 : 0)
        : (bs.active ? 1 : 0);
      const statusText = id === "egirShip"
        ? (sim.egirSixActive ? (aegirState.strategyId === "band_egir" ? "6换人" : "6复活") : bs.active ? "3吞噬" : `${bs.count}/3`)
        : id === "skillfulShip" && bs.active
          ? `${sim.skillfulRadiusMode}格`
          : bs.category === "core" && bs.active ? (bs.count >= 6 ? "6人激活" : "3人激活") : `${bs.count}/${bs.minimum}`;
      return `
        <li class="covenant-badge" data-tier="${tier}" data-bond="${id}" title="${escapeHtml(bs.name)} (${bs.count}/${bs.minimum})">
          <span class="covenant-emblem" aria-hidden="true">
            <img src="./assets/covenants/${id}.svg" alt="" width="23" height="23" />
          </span>
          <span class="covenant-label">
            <span>${escapeHtml(bs.name)} <strong>${bs.distinctCount}</strong>${bs.harmonyBonus ? `<small> +${bs.harmonyBonus}</small>` : ""}</span>
            <span class="covenant-status">${statusText}</span>
          </span>
        </li>
      `;
    }).filter(Boolean).join("");
    return `<div class="covenant-bar" aria-label="阵容盟约"><span class="field-label">阵容盟约</span><ul class="covenant-list">${badges}</ul></div>`;
  }

  function renderStatusBadge(row) {
    if (row.finalStatus === "survived") {
      const ratio = row.maxHp > 0 ? Math.max(0, Math.min(100, Math.round((row.hpAfterPhaseB / row.maxHp) * 100))) : 100;
      return `<span class="aegir-status-pill is-alive" title="存活：剩余 ${aegirFormatNum(row.hpAfterPhaseB)} / ${aegirFormatNum(row.maxHp)}">
        <i class="aegir-dot"></i>存活 ${ratio}%
      </span>`;
    }
    if (row.finalStatus === "substitute") {
      return `<span class="aegir-status-pill is-sub" title="归溟幽灵鲨触发替身，不占复活/换人名额">替身</span>`;
    }
    if (row.finalStatus === "revived") {
      return `<span class="aegir-status-pill is-revived" title="6 阿戈尔原地复活（不再二次吞噬）">复活</span>`;
    }
    if (row.finalStatus === "replaced") {
      return `<span class="aegir-status-pill is-swapped" title="歌蕾蒂娅换人：由 ${escapeHtml(row.replacedByName || "")} 替补上场">→${escapeHtml(row.replacedByName || "")}</span>`;
    }
    return `<span class="aegir-status-pill is-fallen" title="被吞噬击倒离场">击倒</span>`;
  }

  function renderAegirUnitStrip(label, zone, units, sim) {
    const isGladiia = zone === "bench" && aegirState.strategyId === "band_egir";
    const metaByUid = new Map(sim.benchMeta.map((m) => [m.uid, m]));
    const hint = isGladiia
      ? ' <span class="bench-hint aegir-gladiia-inline">（歌蕾蒂娅换人：从右向左召唤可部署的阿戈尔，可拖动排序）</span>'
      : zone === "bench"
        ? ' <span class="bench-hint">（可参与含整备区优选，拖动可与棋盘互换）</span>'
        : ' <span class="bench-hint">（暂不参与战斗与含整备区优选）</span>';

    return `
      <div class="bench-section">
        <div class="field-label"><span>${label}${hint}</span></div>
        <div class="unit-pill-list ${isGladiia ? "is-gladiia-bench" : ""}" data-drop-zone="${zone}">
          ${units.length ? units.map((unit) => {
            const op = aegirGetOperator(unit.opId);
            if (!op) return "";
            const meta = zone === "bench" ? metaByUid.get(unit.uid) : null;
            const subTag = isGladiia && meta?.rightRank && meta.rightRank <= 3 ? `·替#${meta.rightRank}` : "";
            const summonedCls = meta?.summonedAt ? "is-summoned" : "";
            const qLabel = unit.quality === "elite" ? "精" : "普";
            return `
              <div class="unit-chip-wrap ${summonedCls}" data-drag-uid="${escapeHtml(unit.uid)}" data-drop-zone="${zone}">
                <button type="button" class="unit-chip ${ui.selectedUid === unit.uid ? "is-selected" : ""}"
                  data-action="select-unit" data-uid="${escapeHtml(unit.uid)}">
                  <img src="${escapeHtml(op.avatar)}" alt="" loading="lazy" draggable="false" onerror="this.style.display='none'" />
                  <span>${escapeHtml(op.name)}（${qLabel}${subTag}）</span>
                </button>
                <button type="button" class="chip-remove" data-action="remove-unit" data-uid="${escapeHtml(unit.uid)}"
                  aria-label="移除${escapeHtml(op.name)}" title="移除${escapeHtml(op.name)}">×</button>
              </div>`;
          }).join("") : '<span class="strip-empty">拖入干员</span>'}
        </div>
      </div>`;
  }

  function renderBoardCard(sim) {
    const { cols, rows, map, disabledSet, highSet } = sim.boardMeta;
    const isBattlefield = Boolean(map);
    const cellUnits = new Map(sim.boardUnits.map((u) => [`${u.x},${u.y}`, u]));
    const rowByUid = new Map(sim.settlementRows.map((r) => [r.uid, r]));
    const hoveredVictims = ui.hoverUid ? new Set(sim.swallowedBy.get(ui.hoverUid) || []) : null;
    let validCellCount = 0;

    let cellsHtml = "";
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const key = `${x},${y}`;
        const terrain = map ? BATTLEFIELD_TERRAIN[map.tiles[y][x]] : null;
        const disabled = disabledSet.has(key);
        if (!disabled) validCellCount += 1;
        const elevated = highSet.has(key);
        const terrainClass = terrain ? `terrain-${terrain.kind}` : (elevated ? "terrain-high" : "");
        const terrainLabel = terrain ? `${terrain.label}，` : "";
        const terrainTitle = terrain ? `${terrain.label} · ${disabled ? "不可部署" : "可部署"}` : "";
        const coordinate = map ? "" : `<span class="cell-coord">${x + 1},${y + 1}</span>`;

        if (disabled) {
          if (terrain) {
            cellsHtml += terrain.kind === "void"
              ? `<div class="board-cell terrain-void" aria-hidden="true"></div>`
              : `<div class="board-cell ${terrainClass} is-disabled-cell" role="img" aria-label="(${x + 1}, ${y + 1}) ${escapeHtml(terrainLabel)}不可部署" title="${escapeHtml(terrainTitle)}"></div>`;
          } else {
            cellsHtml += `<div class="board-cell is-disabled-cell" data-action="cell-click" data-x="${x}" data-y="${y}">
              ${coordinate}
              <span>${AEGIR_ICONS.block}</span>
              <span class="cell-empty-label">禁用地形</span>
              <button type="button" class="cell-hit" aria-label="(${x + 1}, ${y + 1}) 禁用地形" ${ui.terrainEditMode ? "" : "disabled"}></button>
            </div>`;
          }
          continue;
        }

        const unit = cellUnits.get(key) || null;
        const row = unit ? rowByUid.get(unit.uid) : null;
        const rawUnit = unit ? aegirState.units.find((u) => u.uid === unit.uid) : null;
        const op = unit ? aegirGetOperator(unit.opId) : null;
        const hasSeaborn = !unit && aegirState.seaborn.enabled && aegirState.seaborn.x === x && aegirState.seaborn.y === y;
        const unitReport = unit ? sim.finalReports.get(unit.uid) : null;
        const inInspire = Boolean(unit && ui.layers.auras && unitReport && (unitReport.inspireReceived > 0 || unitReport.hpInspireReceived > 0));
        const inSkillful = Boolean(unit && ui.layers.auras && unitReport && unitReport.hasSkillful);
        const isSelected = Boolean(unit && unit.uid === ui.selectedUid);
        const isHoverVictim = Boolean(hoveredVictims && unit && hoveredVictims.has(unit.uid));
        const isHoverActor = Boolean(ui.hoverUid && unit && unit.uid === ui.hoverUid);

        let statusBorderCls = "";
        if (ui.layers.status && row) {
          if (row.finalStatus === "fallen") {
            statusBorderCls = "is-aegir-dead";
          } else if (
            row.finalStatus === "revived" ||
            row.finalStatus === "replaced" ||
            row.finalStatus === "summoned_from_bench" ||
            row.finalStatus === "substitute"
          ) {
            statusBorderCls = "is-aegir-blue";
          }
        }

        const cls = [
          "board-cell",
          "aegir-cell",
          terrainClass,
          unit || hasSeaborn ? "is-occupied" : "",
          isSelected ? "is-selected" : "",
          statusBorderCls,
          inInspire ? "is-inspire-aura" : "",
          inSkillful ? "is-skillful-aura" : "",
          isHoverVictim ? "is-hover-victim" : "",
          isHoverActor ? "is-hover-actor" : "",
        ].filter(Boolean).join(" ");

        if (!unit) {
          if (hasSeaborn) {
            cellsHtml += `
              <div class="${cls} is-seaborn-solo" data-action="cell-click" data-x="${x}" data-y="${y}" data-drop-cell="true"
                data-drag-seaborn="true"
                title="${sim.seaborn.valid ? "海嗣（随浊心斯卡蒂绑定在场 · 可直接拖拽至任意空闲可部署格）" : "海嗣当前位置无效 · 可拖拽至任意空闲可部署格"}">
                ${coordinate}
                ${terrain?.elevated ? renderAegirBattlefieldTerrain(terrain) : ""}
                <div class="avatar-wrap is-seaborn-avatar ${sim.seaborn.valid ? "" : "is-invalid"}">
                  <img class="avatar-img aegir-seaborn-img" src="${AEGIR_SEABORN_ICON}" alt="海嗣" draggable="false" />
                  ${aegirState.seaborn.pinned ? `<span class="quality-pill is-elite">锁</span>` : ""}
                </div>
                <div class="cell-unit-name">海嗣</div>
              </div>
            `;
          } else {
            cellsHtml += `
              <div class="${cls}" data-action="cell-click" data-x="${x}" data-y="${y}" data-drop-cell="true" ${terrainTitle ? `title="${escapeHtml(terrainTitle)}"` : ""}>
                ${coordinate}
                ${terrain ? renderAegirBattlefieldTerrain(terrain) : '<span class="cell-empty-label">空位</span>'}
                <button type="button" class="cell-hit" aria-label="(${x + 1}, ${y + 1}) ${escapeHtml(terrainLabel)}空位"></button>
              </div>
            `;
          }
          continue;
        }

        const isSwapped = row.finalStatus === "replaced";
        const subOp = row.replacedByUid ? aegirGetOperator(sim.summonedUnits.find((s) => s.uid === row.replacedByUid)?.opId) : null;
        const pinText = rawUnit?.pinPos && rawUnit?.pinFacing ? "位向" : rawUnit?.pinPos ? "位" : rawUnit?.pinFacing ? "向" : "";
        const bondNames = [...unit.bonds]
          .map((bid) => {
            const bName = aegirGetBond(bid)?.name || bid;
            return unit.isoBonds.has(bid) ? `${bName}·同` : bName;
          })
          .join(" / ");
        const statusSummary = row.finalStatus === "fallen"
          ? `被吞噬击倒 (${aegirFormatNum(row.maxHp)} HP / -${aegirFormatNum(row.damageTaken)})`
          : row.finalStatus === "revived"
            ? "6阿戈尔复活"
            : row.finalStatus === "substitute"
              ? "归溟幽灵鲨替身"
              : row.finalStatus === "replaced"
                ? `歌蕾蒂娅换人 → ${row.replacedByName || ""}`
                : `存活 (${aegirFormatNum(row.hpAfterPhaseB)} / ${aegirFormatNum(row.maxHp)} HP)`;

        const tooltip = `${op.name} · ${statusSummary}${row.devourFinalAtk > 0 ? ` · 吞噬 +${aegirFormatNum(row.devourFinalAtk)}` : ""}${inInspire && unitReport.inspireReceived ? ` · 攻击鼓舞 +${aegirFormatNum(unitReport.inspireReceived)}` : ""}${inInspire && unitReport.hpInspireReceived ? ` · 生命鼓舞 +${aegirFormatNum(unitReport.hpInspireReceived)}` : ""}`;

        cellsHtml += `
          <div class="${cls}" data-action="cell-click" data-x="${x}" data-y="${y}" data-cell-uid="${escapeHtml(unit.uid)}"
            data-drag-uid="${escapeHtml(unit.uid)}" data-drop-cell="true"
            title="${escapeHtml(tooltip)}">
            ${coordinate}
            ${terrain?.elevated ? renderAegirBattlefieldTerrain(terrain) : ""}
            <button type="button" class="cell-hit" aria-pressed="${Boolean(isSelected)}"
              aria-label="(${x + 1}, ${y + 1}) ${escapeHtml(terrainLabel)}${escapeHtml(op.name)}"></button>
            ${ui.layers.orderPin && row.deployOrder ? `<span class="aegir-order-badge" title="阿戈尔部署/吞噬顺位 #${row.deployOrder}">#${row.deployOrder}</span>` : ""}
            ${ui.layers.orderPin && pinText ? `<span class="aegir-pin-badge" title="已锁定：${pinText}">${AEGIR_ICONS.pin}${pinText}</span>` : ""}
            <button type="button" class="facing-badge" draggable="false" data-action="rotate-unit" data-uid="${escapeHtml(unit.uid)}"
              title="当前朝${AEGIR_DIRECTIONS[unit.facing].label}（点击顺时针旋转朝向）" aria-label="旋转 ${escapeHtml(op.name)} 朝向">
              ${AEGIR_ICONS[unit.facing]}
            </button>
            <div class="avatar-wrap ${unit.quality === "elite" ? "is-elite" : ""}">
              <span class="avatar-fallback" aria-hidden="true">${escapeHtml(op.name.slice(0, 1))}</span>
              <img class="avatar-img" src="${escapeHtml(op.avatar)}" alt="" loading="lazy" draggable="false" onerror="this.style.display='none'" />
              ${unit.isoBonds.size > 0 ? `<span class="status-tag-iso">同构</span>` : ""}
              ${isSwapped && subOp ? `<img class="aegir-swap-mini" src="${escapeHtml(subOp.avatar)}" alt="${escapeHtml(subOp.name)}" title="替补上场：${escapeHtml(subOp.name)}" draggable="false" />` : ""}
              <span class="quality-pill ${unit.quality === "elite" ? "is-elite" : ""}">${unit.quality === "elite" ? "精" : "普"}</span>
            </div>
            <div class="cell-unit-name">${escapeHtml(op.name)}</div>
            <div class="cell-unit-sub" title="${escapeHtml(bondNames)}">${escapeHtml(bondNames || "无盟约")}</div>
          </div>
        `;
      }
    }

    const fieldCount = sim.boardUnits.length;
    const benchCount = sim.benchUnits.length;
    const poolCount = fieldCount + benchCount;
    const maxFieldSlots = Math.min(validCellCount, sim.maxPopulation);
    const targetCount = Math.min(maxFieldSlots, poolCount);
    const extraCount = Math.max(0, poolCount - targetCount);
    const isOverPop = fieldCount > sim.maxPopulation;
    const rosterExceeds = extraCount > AEGIR_MAX_ROSTER_EXTRA_UNITS;
    const rosterNoBench = benchCount === 0 && !isOverPop;
    const rosterBtnLabel = ui.optPending
      ? "正在优选阵容…"
      : rosterExceeds
        ? `含整备区优选（超上限 ${poolCount}/${targetCount + AEGIR_MAX_ROSTER_EXTRA_UNITS}）`
        : benchCount > 0 || isOverPop
          ? `含整备区优选（${poolCount} 选 ${targetCount}）`
          : "含整备区优选阵容";

    return `
      <section class="surface-card board-card aegir-board-card">
        <div class="card-header board-header">
          <div class="board-heading">
            <h2 class="card-title">阵容棋盘</h2>
            <div class="board-preset-actions">
              <button type="button" class="btn btn-sm btn-soft" id="save-lineup" data-action="open-save-preset"
                aria-haspopup="dialog" aria-controls="preset-dialog">保存阵容</button>
            </div>
          </div>
          <p class="card-subtitle">从目录拖动干员头像到空格可直接部署，点击目录卡片加入整备区；点击棋盘干员查看详情。</p>
        </div>

        ${sim.warnings.length > 0 ? `<div class="warn-banner">${sim.warnings.map((w) => escapeHtml(w)).join("；")}</div>` : ""}

        ${renderBondPills(sim)}

        <div class="board-well">
          <div class="board-toolbar">
            <div class="board-map-controls">
              <button type="button" class="btn btn-sm" id="battlefield-map" data-action="open-battlefield-picker"
                aria-haspopup="dialog" aria-controls="battlefield-dialog">地图选择</button>
            ${map ? `<button type="button" class="btn btn-sm ${map.mirrored ? "btn-mint-soft" : ""}" data-action="mirror-map" aria-pressed="${map.mirrored}" title="左右翻转战场和阵容">左右镜像</button>` : ""}
              <span class="map-current">${escapeHtml(map?.name || "自定义棋盘")}</span>
              ${map ? "" : `<div class="board-size-controls">
                ${renderStepper("inp-board-cols", "boardCols", cols, 2, 8, "棋盘列数", true)}
                <span aria-hidden="true">×</span>
                ${renderStepper("inp-board-rows", "boardRows", rows, 2, 8, "棋盘行数", true)}
              </div>`}
              ${aegirState.seaborn.enabled ? `
                <button type="button" class="btn btn-sm" data-action="auto-seaborn" title="取消海嗣手动锁定并自动选点">海嗣自动</button>
              ` : ""}
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:0.35rem;align-items:center;">
              ${map ? "" : `<button type="button" class="btn btn-sm ${ui.terrainEditMode ? "btn-danger-soft" : ""}"
                data-action="toggle-terrain-mode">
                ${AEGIR_ICONS.block}
                <span>${ui.terrainEditMode ? "完成地形标记" : "标记禁用格"}</span>
              </button>`}
              <button type="button" class="btn btn-sm" data-action="undo-board"
                ${undoStack.length && !ui.optPending ? "" : "disabled"}
                title="${undoStack.length ? "撤销上一步操作 (Ctrl/⌘+Z)" : "暂无可撤销的操作"}">
                ${AEGIR_ICONS.undo}
                <span>撤销</span>
              </button>
              <button type="button" class="btn btn-sm" data-action="clear-board">清空阵容</button>
            </div>
            <span class="pop-badge ${isOverPop ? "is-over" : ""}">在场 ${fieldCount} / ${sim.maxPopulation} 人</span>
          </div>

          <div class="aegir-layer-bar">
            <div class="aegir-layer-toggles" role="group" aria-label="可视化图层">
              <button type="button" class="aegir-layer-btn ${ui.layers.chains ? "is-on" : ""}" data-action="toggle-layer" data-layer="chains">吞噬链路</button>
              <button type="button" class="aegir-layer-btn ${ui.layers.orderPin ? "is-on" : ""}" data-action="toggle-layer" data-layer="orderPin">顺位/锁定</button>
              <button type="button" class="aegir-layer-btn ${ui.layers.status ? "is-on" : ""}" data-action="toggle-layer" data-layer="status">生死边框</button>
              <button type="button" class="aegir-layer-btn ${ui.layers.auras ? "is-on" : ""}" data-action="toggle-layer" data-layer="auras">鼓舞/灵巧</button>
            </div>
          </div>

          <div class="${isBattlefield ? "battlefield-frame" : ""}">
            <div class="board-scroll">
              <div class="aegir-board-stage" id="aegir-board-stage">
                <div class="board-grid${isBattlefield ? " is-battlefield" : ""} aegir-board-grid"
                  id="aegir-board-grid" style="--board-columns:${cols};">
                  ${isBattlefield ? renderAegirBattlefieldDevices(map) : ""}
                  ${cellsHtml}
                </div>
                <svg class="aegir-svg-overlay" id="aegir-svg-overlay" aria-hidden="true"></svg>
              </div>
            </div>
            ${isBattlefield ? `<ul class="battlefield-legend" aria-label="地形图例">
              <li><i class="terrain-ground"></i>地面</li>
              <li><i class="terrain-high"></i>高台</li>
              <li><i class="terrain-obstacle"></i>不可部署</li>
              <li><i class="terrain-goal"></i>蓝门</li>
              <li><i class="terrain-spawn"></i>红门</li>
            </ul>` : ""}
          </div>

          <div class="aegir-board-legend">
            <span><i class="lg-box lg-dead"></i>红框：击倒</span>
            <span><i class="lg-box lg-blue"></i>蓝框：复活/替换/替身</span>
            <span><i class="lg-box lg-prism"></i>头像流光：受到鼓舞</span>
            <span><i class="lg-dot lg-carry"></i>克莱门莎链</span>
            <span><i class="lg-dot lg-skadi"></i>红蒂链</span>
            <span><i class="lg-dot lg-shared"></i>双鱼王共用</span>
            <span class="aegir-legend-tip">点击格角箭头或按 R / 方向键旋转</span>
          </div>

          ${renderAegirUnitStrip("整备区", "bench", sim.benchUnits, sim)}
          ${renderAegirUnitStrip("待摆放干员", "board", sim.unplacedBoardUnits, sim)}
        </div>

        <div class="opt-panel">
          <div class="opt-actions">
            <button type="button" class="btn btn-soft btn-block" id="btn-run-optimize" data-action="optimize-board"
              ${fieldCount === 0 || ui.optPending ? "disabled" : ""}
              title="仅优化当前已在棋盘上的干员站位、朝向与海嗣选点">
              ${AEGIR_ICONS.spark}
              <span>优化场上站位</span>
            </button>
            <button type="button" class="btn btn-primary btn-block" data-action="optimize-roster"
              ${poolCount === 0 || rosterNoBench || ui.optPending ? "disabled" : ""}
              title="${
                rosterNoBench
                  ? "整备区暂无备选干员，可直接优化场上站位"
                  : rosterExceeds
                    ? `场上与整备区共 ${poolCount} 人，最多支持超出人口上限 ${AEGIR_MAX_ROSTER_EXTRA_UNITS} 名备选`
                    : `从场上与整备区共 ${poolCount} 人中选出最优 ${targetCount} 人上场并优化站位（不含待摆放干员）`
              }">
              ${AEGIR_ICONS.spark}
              <span>${escapeHtml(rosterBtnLabel)}</span>
            </button>
          </div>
          ${ui.optNotice ? `<div class="opt-feedback${ui.optTone === "warn" ? " is-warn" : ""}">${escapeHtml(ui.optNotice)}</div>` : ""}
        </div>
      </section>
    `;
  }

  function renderResultSummaryCard(sim) {
    const clemntUid = findClemntUid(aegirState.units);
    const tr = clemntUid ? sim.finalReports.get(clemntUid) || null : null;
    const tu = clemntUid ? sim.boardUnits.find((u) => u.uid === clemntUid) || null : null;
    const inspireProviders = sim.inspireProviders || sim.skadiDetails || [];
    const clemntDps = tr ? computeAegirClemntDps(sim) : null;

    let heroHtml = "";
    if (tr) {
      const total = Math.max(1, tr.effectiveTotalAtk);
      const ownW = Math.max(0, Math.min(100, (tr.ownPanelAtk / total) * 100));
      const devourW = Math.max(0, Math.min(100, (tr.devourFinalAtk / total) * 100));
      const inspireW = Math.max(0, Math.min(100, (tr.inspireReceived / total) * 100));
      const statusText = tr.finalStatus === "survived" ? "存活" : tr.finalStatus === "substitute" ? "替身" : tr.finalStatus === "revived" ? "6阿戈尔复活" : "整备换上场";
      const inspireLegendLabel = tr.inspireSourceKind === "cetsyr"
        ? "魔王鼓舞"
        : tr.inspireSourceKind === "skadi2"
          ? "红蒂鼓舞"
          : (sim.cetsyrSkill === "s2" && sim.cetsyrDetails?.length && !sim.skadiDetails?.length ? "魔王鼓舞" : "鼓舞加算");
      const inspireMathLines = inspireProviders.length
        ? inspireProviders.map((p) => {
            const stTxt = p.finalStatus === "survived" ? "存活" : p.finalStatus === "revived" ? "复活·吞噬清零" : "换上场·吞噬清零";
            const isChosen = (p.inspireStat === "hp" ? tr.hpInspireSourceUid : tr.inspireSourceUid) === p.uid;
            const covers = p.unionTiles.has(`${tr.x},${tr.y}`);
            const tag = isChosen ? "生效·最高" : covers ? "覆盖·未叠加" : "未覆盖";
            if (p.inspireStat === "hp") return `${escapeHtml(p.name)}(S3·${stTxt}) 最大生命 ${aegirFormatNum(p.inspireBase)} × ${aegirFormatPct(p.ratio)} = +${aegirFormatNum(p.inspireAmount)} 生命 [${tag}]`;
            return `${escapeHtml(p.name)}(${p.skill.toUpperCase()}·${stTxt}) (${aegirFormatNum(p.ownBareCultivatedAtk)}${p.victoriaAtk ? ` × (1 + ${aegirFormatPct(p.victoriaAtk)} 六维)` : ""} + ${aegirFormatNum(p.devourAtk)}) × ${aegirFormatPct(p.ratio)} = +${aegirFormatNum(p.inspireAmount)} [${tag}]`;
          }).join("；")
        : "场上无在场浊心斯卡蒂或魔王";

      heroHtml = `
        <div class="aegir-kpi-head">
          <div class="aegir-kpi-metric aegir-kpi-atk-hero">
            <div class="aegir-kpi-label">克莱门莎 · 终态总有效攻击力</div>
            <div class="aegir-kpi-number">${aegirFormatNum(tr.effectiveTotalAtk)}</div>
          </div>
          <div class="aegir-kpi-metric aegir-kpi-dps-hero" title="按 克莱门莎 S3 模型测算，目标为空白测试木桩（0 防御 / 0 法抗 / 0 元素抗性）">
            <div class="aegir-kpi-label">空白木桩 DPS</div>
            <div class="aegir-kpi-number">${clemntDps ? aegirFormatNum(clemntDps.dps) : "—"}</div>
          </div>
        </div>

        <div class="aegir-kpi-subrow">
          <span>全队总攻 <strong>${aegirFormatNum(sim.teamTotalEffectiveAtk)}</strong></span>
          <span class="aegir-kpi-disclaimer">理论近似值，以游戏内实际为准</span>
          ${clemntDps ? `<span>${clemntDps.seconds}s 总伤 <strong>${aegirFormatNum(clemntDps.damage)}</strong></span>` : ""}
          ${tr.inspireOverlapCount >= 2 ? `<span class="aegir-kpi-note" title="多名吟游者同时覆盖时仅取最高鼓舞，不叠加">多源鼓舞取最高（${escapeHtml(tr.inspireSourceName || "")}）</span>` : ""}
        </div>

        <div class="aegir-breakdown-bar" role="img" aria-label="攻击力组成：自身 ${aegirFormatNum(tr.ownPanelAtk)}，吞噬 ${aegirFormatNum(tr.devourFinalAtk)}，鼓舞 ${aegirFormatNum(tr.inspireReceived)}">
          <span class="seg-own" style="width:${ownW.toFixed(1)}%"></span>
          <span class="seg-devour" style="width:${devourW.toFixed(1)}%"></span>
          <span class="seg-inspire" style="width:${inspireW.toFixed(1)}%"></span>
        </div>
        <div class="aegir-breakdown-legend">
          <span><i class="lg-dot lg-own"></i>自身面板 <strong>${aegirFormatNum(tr.ownPanelAtk)}</strong></span>
          <span><i class="lg-dot lg-carry"></i>吞噬加算 <strong>+${aegirFormatNum(tr.devourFinalAtk)}</strong></span>
          <span><i class="lg-dot lg-skadi"></i>${inspireLegendLabel} <strong>+${aegirFormatNum(tr.inspireReceived)}</strong></span>
        </div>

        <div class="aegir-capsule-row">
          ${tr.hpInspireReceived ? `<span class="aegir-capsule is-mint">魔王 S3 · 最大生命 ${aegirFormatNum(tr.effectiveMaxHp)}（+${aegirFormatNum(tr.hpInspireReceived)}）</span>` : ""}
          <span class="aegir-capsule ${tr.hasSkillful ? "is-mint" : "is-muted"}">
            灵巧：${tr.hasSkillful ? `已覆盖 +${tr.skillfulAspdReceived} 速` : (sim.skillfulActive ? "未覆盖" : "未激活")}
          </span>
          <span class="aegir-capsule ${tr.totalAspdBonus > 0 ? "is-mint" : ""}" title="有效攻速 ${tr.effectiveAspd}（上限 600）">总攻速 ${tr.totalAspdBonus >= 0 ? `+${tr.totalAspdBonus}` : tr.totalAspdBonus}</span>
          <span class="aegir-capsule">阻挡 ${tr.finalBlock}</span>
          <span class="aegir-capsule is-alive">${statusText}</span>
          <span class="aegir-capsule">本回合吞噬 +${sim.totalAegirStacksGained} 层</span>
          ${tr.clemntWaterRecoveryPct > 0 ? `<span class="aegir-capsule is-mint">侵蚀冷却恢复 +${tr.clemntWaterRecoveryPct}%</span>` : ""}
          ${tr.ulpiaAtkPct > 0 ? `<span class="aegir-capsule is-amber">乌尔比安攻 +${aegirFormatPct(tr.ulpiaAtkPct)}</span>` : ""}
          ${tr.underflowAspdReceived > 0 ? `<span class="aegir-capsule is-mint">深巡速 +${tr.underflowAspdReceived}</span>` : ""}
          ${tr.ghost2SpBonus > 0 ? `<span class="aegir-capsule is-sub">归鲨回技 +${tr.ghost2SpBonus}</span>` : ""}
        </div>

        <div class="aegir-math-fold">
          <button type="button" class="aegir-fold-btn" data-action="toggle-carry-math">
            ${ui.showCarryMath ? "▾ 收起克莱门莎逐项公式明细" : "▸ 展开克莱门莎逐项公式明细（白值 / 吞噬来源 / 鼓舞 / 木桩 DPS）"}
          </button>
          ${ui.showCarryMath ? `
            <div class="aegir-math-body">
              <div><strong>自身面板：</strong>基础练度白值 ${aegirFormatNum(tr.basePanelAtk)} × (1 + ${aegirFormatPct(tr.totalAtkPct)}) = ${aegirFormatNum(tr.ownPanelAtk)}
                ${tr.atkPctSources.length ? `<small>（${tr.atkPctSources.map((s) => `${s.label} +${aegirFormatPct(s.value)}`).join("，")}）</small>` : ""}
              </div>
              <div><strong>吞噬来源（×${aegirState.units.find((u) => u.uid === tr.uid)?.cultivate ? CULTIVATE_PRESETS[aegirState.units.find((u) => u.uid === tr.uid).cultivate].atk.toFixed(2) : "1.10"} 练度最终加算）：</strong>
                ${tr.devourBreakdown.length
                  ? tr.devourBreakdown.map((d) => `${escapeHtml(d.name)}(纯白 ${d.bareAtk} → +${aegirFormatNum(d.contributedAtk)})`).join("、")
                  : "无"}
              </div>
              <div><strong>吟游者鼓舞（红蒂/魔王同类取最高，不叠加）：</strong>${inspireMathLines}</div>
              ${tr.kjeragMultiplier > 1 ? `<div>谢拉格 · ${sim.cold === "cold" ? "持续寒冷" : "无寒冷"} · 伤害倍率 ×${tr.kjeragMultiplier.toFixed(2)}</div>` : ""}
              ${tr.victoriaMultiplier > 1 ? `<div>维多利亚 · 携带装备 · 伤害倍率 ×${tr.victoriaMultiplier.toFixed(3)}</div>` : ""}
              ${clemntDps ? `
                <div><strong>空白木桩 DPS（S3 · 0 防 / 0 法抗 / 0 元素抗）：</strong>
                  ${aegirFormatNum(clemntDps.dps)} / 秒（${clemntDps.seconds} 秒累计 ${aegirFormatNum(clemntDps.damage)}，有效攻速 ${Math.round(clemntDps.effectiveSpeed)}，侵蚀爆条 ${clemntDps.breaks} 次）
                </div>
              ` : ""}
            </div>
          ` : ""}
        </div>
      `;
    } else if (tu) {
      heroHtml = `
        <div class="aegir-dead-alert">
          <strong>克莱门莎在吞噬阶段被击倒${tu.finalStatus === "replaced" ? "并被整备区替补替换" : "且未能复活"}！</strong>
          <p>请调整站位朝向、提高阿戈尔层数（增加生命上限）、启用 6 阿戈尔复活，或直接点击「优化场上站位」。</p>
        </div>
      `;
    } else {
      heroHtml = `
        <div class="aegir-empty-hint">
          当前棋盘尚未部署「克莱门莎」。可从下方干员目录拖动克莱门莎到棋盘上，或从整备区拖入棋盘。
        </div>
      `;
    }

    const rowsHtml = sim.settlementRows.map((r) => `
      <tr class="${r.opId === AEGIR_CLEMNT_ID ? "is-carry-row" : ""} ${r.uid === ui.selectedUid ? "is-sel-row" : ""}" data-action="select-unit" data-uid="${escapeHtml(r.uid)}">
        <td class="col-ord">${r.deployOrder ? `#${r.deployOrder}` : (r.finalStatus === "summoned_from_bench" ? "替" : "—")}</td>
        <td class="col-name"><strong>${escapeHtml(r.name)}</strong></td>
        <td class="col-eat">${r.swallowedNames.length ? escapeHtml(r.swallowedNames.join("、")) : "—"}</td>
        <td class="col-num">${r.devourFinalAtk > 0 ? `+${aegirFormatNum(r.devourFinalAtk)}` : (r.phaseADevourAtk > 0 ? `<s title="阵亡清零">+${aegirFormatNum(r.phaseADevourAtk)}</s>` : "0")}</td>
        <td class="col-hp">${aegirFormatNum(r.openingHp)}<small class="${r.phaseBStatus === "fallen" ? "text-danger" : ""}">-${aegirFormatNum(r.damageTaken)}</small>${r.hpInspireReceived ? `<small>开技 +${aegirFormatNum(r.hpInspireReceived)}</small>` : ""}</td>
        <td class="col-status">${renderStatusBadge(r)}</td>
      </tr>
    `).join("");

    return `
      <section class="surface-card aegir-kpi-card">
        ${heroHtml}
        <div class="aegir-settlement-wrap">
          <button type="button" class="aegir-fold-btn" data-action="toggle-settlement">
            ${ui.showSettlement ? "▾ 收起吞噬与生死结算明细表" : "▸ 展开吞噬与生死结算明细表"}（${sim.settlementRows.length} 人）
          </button>
          ${ui.showSettlement ? `
            <p class="bench-hint">开战层数固定 · 助力${sim.bondStatus.deputShip.active ? sim.deputStacks + " 层" : "未激活"} · 协防${sim.bondStatus.emptyShip.active ? "减伤 20%" : "未激活"}</p>
            <div class="aegir-table-scroll">
              <table class="aegir-table">
                <thead>
                  <tr>
                    <th>顺位</th>
                    <th>干员</th>
                    <th>吞噬目标</th>
                    <th>吞噬攻</th>
                    <th>初始血量/伤害</th>
                    <th>归宿</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml || '<tr><td colspan="6" class="aegir-empty-hint">暂无结算记录</td></tr>'}</tbody>
              </table>
            </div>
            ${sim.settlementRows.filter(r => r.hitsTaken).map(r => `
              <details class="aegir-hit-details">
                <summary>${escapeHtml(r.name)} · 防御 ${aegirFormatNum(r.defense)} · 每口约 ${aegirFormatNum(r.hitDamage)}${r.moduleReviveHit ? " · 模组免死" : ""}</summary>
                <div>逐口剩余生命　${r.hitHistory.map((hp, i) => (r.moduleReviveHit === i + 1 ? "免死后 " : "") + hp).join(" → ")}${r.hitsCancelled ? "（后续 " + r.hitsCancelled + " 次取消）" : ""}</div>
                ${r.firstLifeStacks === null ? "" : `<div>首条命扛住全部 ${r.markedByUids.length} 口需 ${r.firstLifeStacks} 层阿戈尔</div>`}
              </details>
            `).join("")}
          ` : ""}
        </div>
      </section>
    `;
  }

  function renderInspectorCard(sim) {
    const rawUnit = aegirState.units.find((u) => u.uid === ui.selectedUid) || null;
    if (!rawUnit) {
      return `
        <aside class="surface-card col-inspector aegir-inspector-card" aria-labelledby="inspector-title">
          <div class="card-header"><h2 class="card-title" id="inspector-title">干员配置</h2></div>
          <p class="inspector-empty">点击棋盘、整备区或待摆放干员进行配置（普通/精锐、锁定、练度、潜能、模组与同构体转职）。</p>
        </aside>
      `;
    }
    const op = aegirGetOperator(rawUnit.opId);
    const st = aegirGetOpStats(rawUnit.opId);
    if (!op || !st) return "";

    const isConfigurable = AEGIR_CONFIGURABLE_SET.has(op.id);
    const coreMeta = AEGIR_OPERATOR_META[op.id] || null;
    const isPlaced = rawUnit.zone === "board" && Number.isInteger(rawUnit.x) && Number.isInteger(rawUnit.y);
    const maxModLv = getMaxModuleLevel(op.tier, rawUnit.quality === "elite" ? "elite" : "normal");
    const hasIso = rawUnit.equipment.includes(AEGIR_ISOMORPHISM_ID);
    const hasAegirTransfer = hasIso && rawUnit.equipment.some((id) => AEGIR_EQUIP_MAP.get(id)?.grantsBond === "egirShip");
    const hasSkillfulTransfer = hasIso && rawUnit.equipment.some((id) => AEGIR_EQUIP_MAP.get(id)?.grantsBond === "skillfulShip");

    const curReport = sim.finalReports.get(rawUnit.uid) || null;
    const bareAtk = st[rawUnit.quality === "elite" ? "elite" : "normal"].atk;
    const bareHp = st[rawUnit.quality === "elite" ? "elite" : "normal"].hp;

    const cultivateOpts = AEGIR_CULTIVATE_OPTIONS.map((c) => [c.id, c.label]);
    const potOpts = [1, 2, 3, 4, 5, 6].map((p) => [String(p), `潜能 ${p}`]);
    const modOpts = [
      ["", "无模组"],
      ...st.mods.map((m) => [m.code, `${m.code} · ${m.name}`]),
    ];
    const modLvOpts = Array.from({ length: maxModLv + 1 }, (_, lv) => [String(lv), lv === 0 ? "未装配" : `Stage ${lv}`]);

    const equipOpts = aegirBuildAllEquipmentOptions();

    const equipSlotsHtml = [0, 1].map((slotIdx) => {
      const curId = rawUnit.equipment[slotIdx] || "";
      const eq = curId ? AEGIR_EQUIP_MAP.get(curId) : null;
      const icon = eq ? aegirEquipIcon(curId) : "";
      const triggerContent = eq
        ? `${icon ? `<img class="dps-equip-icon" src="${escapeHtml(icon)}" alt="">` : ""}
           <span class="dps-equip-text"><strong>${escapeHtml(aegirEquipLabel(curId))}</strong></span>`
        : '<span class="dps-equip-empty"><span aria-hidden="true">+</span> 添加装备</span>';
      const variantPair = curId ? aegirEquipVariantPair(curId) : null;
      const variantToggle = variantPair
        ? `<div class="segmented aegir-equip-quality" role="group" aria-label="装备槽 ${slotIdx + 1} 品质">
            <button type="button" class="${curId === variantPair.baseId ? "is-active" : ""}" data-action="unit-equip-variant" data-slot="${slotIdx}" data-eq-id="${escapeHtml(variantPair.baseId)}">基础</button>
            <button type="button" class="${curId === variantPair.advancedId ? "is-active" : ""}" data-action="unit-equip-variant" data-slot="${slotIdx}" data-eq-id="${escapeHtml(variantPair.advancedId)}">进阶</button>
          </div>`
        : "";
      const selectHtml = renderCustomSelect(
        `sel-unit-equip-${slotIdx}`,
        `装备槽 ${slotIdx + 1}`,
        curId,
        equipOpts,
        { change: `unitEquip:${slotIdx}`, search: true, placeholder: "添加装备", triggerContent }
      );
      return `<div class="dps-slot aegir-equip-slot">${selectHtml}${variantToggle}</div>`;
    }).join("");

    const avatarQuality = rawUnit.quality === "elite" ? "elite" : "normal";

    return `
      <aside class="surface-card col-inspector aegir-inspector-card" aria-labelledby="inspector-title" data-uid="${escapeHtml(rawUnit.uid)}">
        <div class="card-header"><h2 class="card-title" id="inspector-title">干员配置</h2></div>
        <div class="aegir-insp-head">
          <div class="aegir-insp-ident">
            <button type="button" class="aegir-insp-avatar-btn ${rawUnit.quality === "elite" ? "is-elite" : ""}"
              data-db-ref="#op=${encodeURIComponent(op.id)}" data-quality="${avatarQuality}"
              aria-haspopup="dialog" aria-label="点击查看 ${escapeHtml(op.name)} 规程数据库详情"
              title="点击查看 ${escapeHtml(op.name)} 规程数据库详情（弹窗）">
              <img src="${escapeHtml(op.avatar)}" alt="${escapeHtml(op.name)}" class="aegir-insp-avatar" draggable="false" />
              <span class="aegir-insp-avatar-badge" aria-hidden="true">${AEGIR_ICONS.book}</span>
            </button>
            <div>
              <div class="aegir-insp-title-row">
                <strong class="aegir-insp-name">${escapeHtml(op.name)}${op.id === AEGIR_PITH_ID ? "（Pith）" : ""}</strong>
                <span class="aegir-tier-tag">${op.tier}阶</span>
                <span class="aegir-pos-tag">${st.position === "RANGED" ? "远程" : "近战"}</span>
              </div>
              <div class="aegir-insp-sub">
                白攻 ${bareAtk} · 白血 ${bareHp}
                ${curReport ? ` · 终攻 <strong>${aegirFormatNum(curReport.effectiveTotalAtk)}</strong>` : ""}
              </div>
            </div>
          </div>
        </div>

        ${coreMeta ? `<div class="aegir-core-note"><strong>${escapeHtml(coreMeta.role)}：</strong>${escapeHtml(coreMeta.summary)}</div>` : ""}

        <div class="aegir-insp-controls">
          <div class="aegir-insp-row">
            <div class="seg-group" role="group" aria-label="品质">
              <button type="button" class="seg-btn ${rawUnit.quality === "initial" ? "is-active" : ""}" data-action="unit-quality" data-quality="initial">普通</button>
              <button type="button" class="seg-btn ${rawUnit.quality === "elite" ? "is-active" : ""}" data-action="unit-quality" data-quality="elite">精锐</button>
            </div>
            ${isPlaced ? `
              <div class="seg-group" role="group" aria-label="朝向">
                ${["up", "right", "down", "left"].map((d) => `
                  <button type="button" class="seg-btn ${rawUnit.facing === d ? "is-active" : ""}" data-action="unit-facing" data-facing="${d}" title="朝${AEGIR_DIRECTIONS[d].label}">${AEGIR_ICONS[d]}</button>
                `).join("")}
              </div>
            ` : ""}
          </div>

          ${isPlaced ? `
            <div class="aegir-insp-row">
              <button type="button" class="btn btn-sm ${rawUnit.pinPos ? "btn-mint-soft" : ""}" data-action="toggle-pin-pos">
                ${AEGIR_ICONS.pin} ${rawUnit.pinPos ? "已锁位置" : "锁定位置"}
              </button>
              <button type="button" class="btn btn-sm ${rawUnit.pinFacing ? "btn-mint-soft" : ""}" data-action="toggle-pin-facing">
                ${AEGIR_ICONS.rotate} ${rawUnit.pinFacing ? "已锁朝向" : "锁定朝向"}
              </button>
            </div>
          ` : ""}

          <div class="aegir-field-col">
            <span class="field-label">自持有练度</span>
            ${renderCustomSelect("sel-unit-cultivate", "自持有练度", rawUnit.cultivate, cultivateOpts, { change: "unitField:cultivate" })}
          </div>

          ${isConfigurable ? `
            <div class="aegir-field-col">
              <span class="field-label">潜能（仅影响自身面板）</span>
              ${renderCustomSelect("sel-unit-potential", "潜能", String(rawUnit.potential), potOpts, { change: "unitField:potential" })}
            </div>
            <div class="aegir-field-col">
              <span class="field-label">模组选择（上限 ${maxModLv} 级）</span>
              ${maxModLv > 0
                ? renderCustomSelect("sel-unit-moduleCode", "模组选择", rawUnit.moduleCode || "", modOpts, { change: "unitField:moduleCode" })
                : `<div class="aegir-static-pill">普通品质不可装配模组</div>`}
            </div>
            ${maxModLv > 0 && rawUnit.moduleCode ? `
              <div class="aegir-field-col">
                <span class="field-label">模组等级</span>
                ${renderCustomSelect("sel-unit-moduleLevel", "模组等级", String(rawUnit.moduleLevel), modLvOpts, { change: "unitField:moduleLevel" })}
              </div>
            ` : ""}
          ` : `
            <div class="aegir-field-col">
              <span class="field-label">鱼粮口径</span>
              <div class="aegir-static-pill">被吞噬贡献纯白值 ${bareAtk}</div>
            </div>
          `}

          <div class="aegir-equip-section">
            <span class="field-label">装备栏（最多 2 格） & 同构体转职</span>
            <div class="aegir-transfer-row">
              <button type="button" class="btn btn-sm ${hasAegirTransfer ? "btn-mint-soft" : ""}" data-action="toggle-transfer" data-bond="egirShip">
                ${hasAegirTransfer ? "✓ 已转【阿戈尔】" : "+ 转【阿戈尔】"}
              </button>
              <button type="button" class="btn btn-sm ${hasSkillfulTransfer ? "btn-mint-soft" : ""}" data-action="toggle-transfer" data-bond="skillfulShip">
                ${hasSkillfulTransfer ? "✓ 已转【灵巧】" : "+ 转【灵巧】"}
              </button>
              ${["kjeragShip","victoriaShip"].map(id => {
                const on = hasIso && rawUnit.equipment.some(eq => AEGIR_EQUIP_MAP.get(eq)?.grantsBond === id);
                return `<button type="button" class="btn btn-sm ${on ? "btn-mint-soft" : ""}" data-action="toggle-transfer" data-bond="${id}">${on ? "✓ 已转" : "+ 转"}【${aegirGetBond(id).name}】</button>`;
              }).join("")}
            </div>
            <div class="dps-equip-grid aegir-equip-grid">${equipSlotsHtml}</div>
          </div>

          <div class="aegir-insp-footer">
            <button type="button" class="btn btn-sm" data-action="toggle-zone">
              ${isPlaced ? "移至整备区" : "部署至棋盘"}
            </button>
            <button type="button" class="btn btn-sm btn-danger-soft" data-action="remove-unit" data-uid="${escapeHtml(rawUnit.uid)}">
              ${AEGIR_ICONS.trash} 移出
            </button>
          </div>
        </div>
      </aside>
    `;
  }

  function matchingAegirCatalogOperators() {
    const q = ui.catalogQuery.trim().toLowerCase();
    const bondFilter = ui.catalogBond;
    const coreOrder = new Map(AEGIR_CORE_IDS.map((id, i) => [id, i]));

    let ops = GAME_DATA.operators.filter((op) => Object.prototype.hasOwnProperty.call(OP_STATS, op.id));
    if (bondFilter) {
      ops = ops.filter((op) => op.states.elite.bonds.includes(bondFilter) || op.states.initial.bonds.includes(bondFilter));
    }
    if (ui.catalogFilter === "aegir") {
      ops = ops.filter((op) => AEGIR_CORE_SET.has(op.id));
    } else if (ui.catalogFilter === "skillful") {
      ops = ops.filter((op) => op.states.initial.bonds.includes("skillfulShip") || op.states.elite.bonds.includes("skillfulShip"));
    } else if (ui.catalogFilter === "high_atk") {
      ops = ops.filter((op) => OP_STATS[op.id].elite.atk >= 850);
    } else if (ui.catalogFilter === "harmony") {
      ops = ops.filter((op) => op.states.initial.bonds.includes("maniShip"));
    }

    if (q) {
      ops = GAME_DATA.operators.filter((op) => {
        if (!Object.prototype.hasOwnProperty.call(OP_STATS, op.id)) return false;
        if (bondFilter && !op.states.elite.bonds.includes(bondFilter)) return false;
        const inName = op.name.toLowerCase().includes(q);
        const inAlias = (op.aliases || []).some((a) => a.toLowerCase().includes(q));
        const inBond = op.states.elite.bonds.some((bid) => (aegirGetBond(bid)?.name || "").toLowerCase().includes(q));
        return inName || inAlias || inBond;
      });
    }

    ops.sort((a, b) => {
      if (ui.catalogFilter === "high_atk") {
        return OP_STATS[b.id].elite.atk - OP_STATS[a.id].elite.atk;
      }
      const ca = coreOrder.has(a.id) ? coreOrder.get(a.id) : 999;
      const cb = coreOrder.has(b.id) ? coreOrder.get(b.id) : 999;
      if (ca !== cb) return ca - cb;
      return OP_STATS[b.id].elite.atk - OP_STATS[a.id].elite.atk;
    });

    return ops;
  }

  function renderCatalogCards(filtered) {
    if (!filtered.length) return '<p class="catalog-empty">没有匹配的干员</p>';
    return filtered.map((op) => {
      const bondText = op.states.elite.bonds.map((bid) => aegirGetBond(bid)?.name || bid).join(" · ");
      return `
        <button type="button" class="op-card-btn"
          data-action="add-operator" data-op="${escapeHtml(op.id)}" data-drag-op="${escapeHtml(op.id)}"
          title="加入整备区：${escapeHtml(op.name)}（可直接拖至棋盘空格部署）">
          <span class="catalog-avatar">
            <span class="avatar-fallback" aria-hidden="true">${escapeHtml(op.name.slice(0, 1))}</span>
            <img src="${escapeHtml(op.avatar)}" alt="" loading="lazy" draggable="false" onerror="this.style.display='none'" />
          </span>
          <div class="op-card-info">
            <div class="op-card-name">${escapeHtml(op.name)}${op.id === AEGIR_PITH_ID ? "（Pith）" : ""} <span class="op-tier">${op.tier}阶</span></div>
            <div class="op-card-bonds">${escapeHtml(bondText || "无原生盟约")}</div>
          </div>
        </button>`;
    }).join("");
  }

  function renderCatalogCard() {
    const filtered = matchingAegirCatalogOperators();
    const q = ui.catalogQuery.trim();

    return `
      <section class="surface-card picker-panel" aria-labelledby="picker-title">
        <div class="section-bar picker-heading">
          <h2 class="section-title" id="picker-title">干员目录</h2>
          <span id="picker-count" class="picker-count">${filtered.length} 名干员</span>
        </div>
        <div class="picker-fields">
          ${renderSearchField("aegir-catalog-search", "搜索干员名或简称", ui.catalogQuery)}
          ${renderCustomSelect("sel-picker-bond", "按盟约筛选干员", ui.catalogBond, [
            ["", "全部盟约"], ...GAME_DATA.bonds.map((b) => [b.id, b.name]),
          ], { search: true, change: "pickerBond" })}
        </div>
        <div class="picker-filters">
          ${[
            ["aegir", "阿戈尔"],
            ["skillful", "灵巧"],
            ["high_atk", "高攻鱼粮"],
            ["harmony", "调和"],
            ["all", "全部干员"],
          ].map(([id, label]) => `
            <button type="button" class="filter-tab ${ui.catalogFilter === id && !q ? "is-active" : ""}"
              aria-pressed="${ui.catalogFilter === id && !q}"
              data-action="set-catalog-filter" data-filter="${id}">${label}</button>
          `).join("")}
        </div>
        <div class="op-catalog-grid" id="operator-catalog">
          ${renderCatalogCards(filtered)}
        </div>
      </section>
    `;
  }

  function updateCatalogSearchInPlace(field, composing) {
    ui.catalogQuery = field.value;
    const clearBtn = field.closest(".search-field")?.querySelector("[data-clear-search]");
    if (clearBtn) clearBtn.hidden = !field.value;
    if (composing) return;
    const filtered = matchingAegirCatalogOperators();
    const catalog = document.getElementById("operator-catalog");
    if (catalog) {
      catalog.innerHTML = renderCatalogCards(filtered);
      catalog.scrollTop = 0;
    }
    const countEl = document.getElementById("picker-count");
    if (countEl) countEl.textContent = `${filtered.length} 名干员`;
  }

  function drawDevourSvgOverlay(sim) {
    const svg = document.getElementById("aegir-svg-overlay");
    const stage = document.getElementById("aegir-board-stage");
    if (!svg || !stage) return;

    if (!ui.layers.chains || !sim.egirActive || sim.devourEdges.length === 0) {
      svg.innerHTML = "";
      return;
    }

    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width === 0 || stageRect.height === 0) return;

    svg.setAttribute("viewBox", `0 0 ${stageRect.width} ${stageRect.height}`);
    svg.setAttribute("width", String(stageRect.width));
    svg.setAttribute("height", String(stageRect.height));

    const centers = new Map();
    for (const el of stage.querySelectorAll("[data-cell-uid]")) {
      const uid = el.dataset.cellUid;
      const r = el.getBoundingClientRect();
      centers.set(uid, {
        x: r.left - stageRect.left + r.width / 2,
        y: r.top - stageRect.top + r.height / 2,
      });
    }

    const uniqueEdges = new Map();
    for (const edge of sim.devourEdges) {
      const key = `${edge.fromUid}->${edge.toUid}`;
      if (!uniqueEdges.has(key)) {
        uniqueEdges.set(key, { fromUid: edge.fromUid, toUid: edge.toUid, actors: new Set() });
      }
      uniqueEdges.get(key).actors.add(edge.actorUid);
    }

    const defs = `
      <defs>
        <marker id="arr-carry" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-emerald)" />
        </marker>
        <marker id="arr-skadi" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-amber)" />
        </marker>
        <marker id="arr-shared" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#5ce8ff" />
        </marker>
        <marker id="arr-other" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--ink-muted)" />
        </marker>
        <linearGradient id="grad-shared" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="var(--accent-emerald)" />
          <stop offset="100%" stop-color="var(--accent-amber)" />
        </linearGradient>
      </defs>
    `;

    let lines = "";
    for (const [key, edge] of uniqueEdges.entries()) {
      const p1 = centers.get(edge.fromUid);
      const p2 = centers.get(edge.toUid);
      if (!p1 || !p2) continue;

      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy);
      if (len < 1) continue;
      const ux = dx / len;
      const uy = dy / len;

      const pad = Math.min(22, len * 0.28);
      const x1 = p1.x + ux * pad;
      const y1 = p1.y + uy * pad;
      const x2 = p2.x - ux * pad;
      const y2 = p2.y - uy * pad;

      const inCarry = sim.targetEdgeKeys.has(key);
      const inSkadi = sim.skadiEdgeKeys.has(key);
      const isHoverMatch = ui.hoverUid ? edge.actors.has(ui.hoverUid) : false;
      const dimmed = ui.hoverUid && !isHoverMatch;

      let kind = "other";
      let marker = "url(#arr-other)";
      if (inCarry && inSkadi) {
        kind = "shared";
        marker = "url(#arr-shared)";
      } else if (inCarry) {
        kind = "carry";
        marker = "url(#arr-carry)";
      } else if (inSkadi) {
        kind = "skadi";
        marker = "url(#arr-skadi)";
      }

      if (kind === "shared") {
        lines += `<line class="aegir-edge is-shared-glow ${dimmed ? "is-dimmed" : ""}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
      }
      lines += `<line class="aegir-edge is-${kind} ${isHoverMatch ? "is-hovered" : ""} ${dimmed ? "is-dimmed" : ""}"
        x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
        marker-end="${marker}" />`;
    }

    svg.innerHTML = defs + lines;
  }

  let latestSim = null;

  function ensureShellMounts() {
    const root = document.getElementById("aegir-interface");
    if (!root) return null;
    if (!document.getElementById("aegir-controls-mount")) {
      root.innerHTML = `
        <div class="aegir-shell">
          <div id="aegir-controls-mount"></div>
          <div id="aegir-compare-mount"></div>
          <div id="aegir-workspace-mount"></div>
        </div>
      `;
    }
    return {
      controls: document.getElementById("aegir-controls-mount"),
      compare: document.getElementById("aegir-compare-mount"),
      workspace: document.getElementById("aegir-workspace-mount"),
    };
  }

  function syncStackHintsInPlace(sim) {
    const egirHint = document.getElementById("aegir-egir-hp-hint");
    if (egirHint) {
      egirHint.textContent = formatEgirHint(sim);
      egirHint.classList.toggle("is-active-hint", sim.egirActive);
    }
    const egirRange = document.getElementById("aegir-stacks-range");
    if (egirRange && document.activeElement !== egirRange) egirRange.value = String(aegirState.egirStacks);
    const egirNum = document.getElementById("aegir-stacks-num");
    if (egirNum && document.activeElement !== egirNum) egirNum.value = String(aegirState.egirStacks);

    const skHint = document.getElementById("aegir-skillful-hint");
    if (skHint) {
      skHint.textContent = formatSkillfulHint(sim);
      skHint.classList.toggle("is-wide", sim.skillfulActive && aegirState.skillfulStacks >= 40);
      skHint.classList.toggle("is-inactive", !sim.skillfulActive);
    }
    const skRange = document.getElementById("aegir-skillful-range");
    if (skRange && document.activeElement !== skRange) skRange.value = String(aegirState.skillfulStacks);
    const skNum = document.getElementById("aegir-skillful-num");
    if (skNum && document.activeElement !== skNum) skNum.value = String(aegirState.skillfulStacks);
  }

  function renderApp({ skipControls = false, preserveFocusId = null } = {}) {
    if (!skipControls) closeCustomSelect();

    const activeEl = document.activeElement;
    const focusId = preserveFocusId || (activeEl && activeEl.tagName === "INPUT" ? activeEl.id : null);
    const selStart = activeEl && typeof activeEl.selectionStart === "number" ? activeEl.selectionStart : null;
    const selEnd = activeEl && typeof activeEl.selectionEnd === "number" ? activeEl.selectionEnd : null;
    const catalogScroll = document.getElementById("operator-catalog")?.scrollTop || 0;
    const boardScroll = document.querySelector("#aegir-workspace-mount .board-scroll")?.scrollLeft || 0;
    const inspEl = document.querySelector("#aegir-workspace-mount .col-inspector");
    const inspScroll = inspEl?.dataset.uid === ui.selectedUid ? inspEl.scrollTop : 0;

    // Enforce target carry + Seaborn <-> Skadi Alter binding
    aegirState.targetUid = findClemntUid(aegirState.units);
    syncSeabornWithSkadi(aegirState);

    const sim = simulateAegir(aegirState);
    latestSim = sim;

    const mounts = ensureShellMounts();
    if (!mounts) return;

    if (skipControls) {
      for (const el of mounts.controls.querySelectorAll(".aegir-pact-row input")) {
        if (el !== document.activeElement) el.value = sim[el.dataset.num || el.dataset.range];
      }
      syncStackHintsInPlace(sim);
    } else {
      mounts.controls.innerHTML = renderControlStrip(sim);
    }

    mounts.compare.innerHTML = renderComparisonPanel();
    mounts.workspace.innerHTML = `
      <div class="aegir-workspace-grid">
        ${renderInspectorCard(sim)}
        <div class="aegir-center-col">
          ${renderBoardCard(sim)}
          ${renderCatalogCard()}
        </div>
        <aside class="col-results aegir-results-col">
          ${renderResultSummaryCard(sim)}
        </aside>
      </div>
    `;

    phoneView.board(renderApp, moveOrSwapUnit, null, () => drawDevourSvgOverlay(sim));
    const nextCatalog = document.getElementById("operator-catalog");
    if (nextCatalog) nextCatalog.scrollTop = catalogScroll;
    const nextBoardScroll = document.querySelector("#aegir-workspace-mount .board-scroll");
    if (nextBoardScroll) nextBoardScroll.scrollLeft = boardScroll;
    const nextInsp = document.querySelector("#aegir-workspace-mount .col-inspector");
    if (nextInsp) nextInsp.scrollTop = inspScroll;

    renderNotice();
    persistWorkspace();

    window.requestAnimationFrame(() => drawDevourSvgOverlay(sim));

    if (!skipControls && focusId) {
      const nextEl = document.getElementById(focusId);
      if (nextEl) {
        nextEl.focus({ preventScroll: true });
        if (selStart !== null && typeof nextEl.setSelectionRange === "function" && nextEl.type !== "number" && nextEl.type !== "range") {
          try { nextEl.setSelectionRange(selStart, selEnd ?? selStart); } catch { /* ignore */ }
        }
      }
    }
  }

  function commitStepperNumber(field, rawValue) {
    const key = field.dataset.number;
    const min = Number(field.dataset.min);
    const max = Number(field.dataset.max);
    const prev = Number(field.getAttribute("aria-valuenow"));
    const next = aegirClampInt(rawValue, min, max, prev);
    if (next === prev) {
      field.value = String(next);
      return;
    }
    if (key === "maxPopulation") {
      aegirState.maxPopulation = next;
      ui.activePresetId = "";
      ui.optNotice = "";
      commitState();
      renderApp();
    } else if (key === "boardCols") {
      switchMapOrSize("", next, aegirState.boardRows);
    } else if (key === "boardRows") {
      switchMapOrSize("", aegirState.boardCols, next);
    }
  }

  function handleCustomSelectChange(key, value) {
    if (key === "pickerBond") {
      ui.catalogBond = value;
      renderApp();
      const catalog = document.getElementById("operator-catalog");
      if (catalog) catalog.scrollTop = 0;
      return;
    }
    if (key === "strategyId") {
      aegirState.strategyId = AEGIR_STRATEGY_MAP.has(value) ? value : "";
      if (value === "band_pith") {
        const gift = aegirState.units.find(u => u.opId === AEGIR_PITH_ID);
        if (!gift) {
          addOperatorToLineup(AEGIR_PITH_ID);
          showToast("Pith 赠送的盟约·辅助干员已加入整备区，上场后生效。");
          return;
        }
        ui.selectedUid = gift.uid;
        showToast("已选中现有的 Pith 辅助干员。");
      }
      ui.activePresetId = "";
      ui.optNotice = "";
      commitState();
      renderApp();
      return;
    }
    if (key === "globalCultivate") {
      aegirState.globalCultivate = Object.prototype.hasOwnProperty.call(CULTIVATE_PRESETS, value) ? value : "e2_60";
      for (const u of aegirState.units) u.cultivate = aegirState.globalCultivate;
      ui.activePresetId = "";
      ui.optNotice = "";
      commitState();
      renderApp();
      return;
    }
    if (key.startsWith("unitField:")) {
      const field = key.slice("unitField:".length);
      const u = aegirState.units.find((x) => x.uid === ui.selectedUid);
      if (!u) return;
      if (field === "cultivate") u.cultivate = value;
      else if (field === "potential") u.potential = aegirClampInt(value, 1, 6, 1);
      else if (field === "moduleCode") {
        u.moduleCode = value || null;
        const op = aegirGetOperator(u.opId);
        const maxLv = getMaxModuleLevel(op.tier, u.quality === "elite" ? "elite" : "normal");
        u.moduleLevel = u.moduleCode ? Math.max(1, Math.min(maxLv, u.moduleLevel || maxLv)) : 0;
      } else if (field === "moduleLevel") {
        u.moduleLevel = aegirClampInt(value, 0, 3, 0);
      }
      ui.activePresetId = "";
      ui.optNotice = "";
      commitState();
      renderApp();
      return;
    }
    if (key.startsWith("unitEquip:")) {
      const slotIdx = Number(key.slice("unitEquip:".length));
      const u = aegirState.units.find((x) => x.uid === ui.selectedUid);
      if (!u) return;
      const eqs = [u.equipment[0] || "", u.equipment[1] || ""];
      eqs[slotIdx] = value || "";
      u.equipment = eqs.filter(Boolean);
      ui.activePresetId = "";
      ui.optNotice = "";
      commitState();
      renderApp();
    }
  }

  // =========================================================================
  // Pointer-Based Drag & Drop (100% aligned with Stack Calculator bindBoardDrag)
  // =========================================================================
  function bindAegirBoardDrag(root) {
    let source = null;
    let target = null;
    let pointer = null;
    let suppressClick = false;
    let scrollFrame = 0;

    function highlight(cell) {
      if (target === cell) return;
      if (target) {
        target.classList.remove("is-drag-over", "is-drag-swap");
        delete target.dataset.dragHint;
      }
      target = cell;
      if (!target) return;
      const swap = Boolean(target.dataset.dragUid || target.dataset.dragSeaborn);
      target.classList.add("is-drag-over");
      target.classList.toggle("is-drag-swap", swap);
      target.dataset.dragHint = swap ? "互换位置" : source.dataset.dragOp ? "部署到此处" : "移至此处";
    }

    function startDrag(cell) {
      source = cell;
      source.classList.add("is-dragging");
      if (source.dataset.dragOp) scrollFrame = window.requestAnimationFrame(scrollTowardBoard);
    }

    function endDrag() {
      source?.classList.remove("is-dragging");
      source = null;
      pointer = null;
      highlight(null);
      window.cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
    }

    function dropTarget(element) {
      const cell = element?.closest?.("[data-drop-cell], [data-drop-zone]");
      if (!source || !source.isConnected || !cell || cell === source) return null;
      if (source.dataset.dragSeaborn) {
        return cell.dataset.dropCell ? cell : null;
      }
      if (source.dataset.dragOp) {
        return cell.dataset.dropCell && !cell.dataset.dragUid ? cell : null;
      }
      // Allow dragging bench chip onto another bench chip to reorder, but not onto the bench container itself
      if (source.dataset.dropZone && source.dataset.dropZone === cell.dataset.dropZone) {
        if (source.dataset.dropZone === "bench" && cell.dataset.dragUid && cell.dataset.dragUid !== source.dataset.dragUid) {
          return cell;
        }
        return null;
      }
      return cell;
    }

    function scrollTowardBoard() {
      if (!source?.isConnected || !pointer) return;
      const { x, y } = pointer;
      const edge = 72;
      const offset = Math.max(0, y - (window.innerHeight - edge)) - Math.max(0, edge - y);
      if (offset) {
        window.scrollBy(0, Math.max(-24, Math.min(24, offset / 3)));
        highlight(dropTarget(document.elementFromPoint(x, y)));
      }
      scrollFrame = window.requestAnimationFrame(scrollTowardBoard);
    }

    function finishDrop(cell) {
      const uid = source?.dataset.dragUid;
      const opId = source?.dataset.dragOp;
      const isSeaborn = Boolean(source?.dataset.dragSeaborn);
      endDrag();
      if (!cell) return;
      if (isSeaborn) {
        moveSeabornToCell(Number(cell.dataset.x), Number(cell.dataset.y));
      } else if (opId) {
        addOperatorToLineup(opId, { x: Number(cell.dataset.x), y: Number(cell.dataset.y) });
      } else if (cell.dataset.dropCell) {
        moveOrSwapUnit(uid, "board", Number(cell.dataset.x), Number(cell.dataset.y));
      } else {
        moveOrSwapUnit(uid, cell.dataset.dropZone, null, null, cell.dataset.dragUid || "");
      }
    }

    root.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      suppressClick = false;
      if (event.target.closest(".facing-badge, .chip-remove, [data-db-ref]") || ui.terrainEditMode) return;
      const cell = event.target.closest("[data-drag-uid], [data-drag-op], [data-drag-seaborn]");
      if (phoneView.media?.matches && event.pointerType === "touch" &&
        (cell?.dataset.dragOp || (cell?.dataset.dragUid && !phoneView.drag && !phoneView.moving))) return;
      if (!cell || (cell.dataset.dragOp && event.pointerType === "touch" && !event.target.closest(".catalog-avatar"))) return;
      pointer = { cell, id: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY };
    });

    root.addEventListener("click", (event) => {
      if (suppressClick && event.detail > 0) {
        suppressClick = false;
        event.stopImmediatePropagation();
      }
    }, true);

    window.addEventListener("blur", endDrag);

    window.addEventListener("pointermove", (event) => {
      if (pointer?.id !== event.pointerId) return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!source && Math.hypot(pointer.x - pointer.startX, pointer.y - pointer.startY) >= 8) {
        startDrag(pointer.cell);
        suppressClick = true;
      }
      if (source) highlight(dropTarget(document.elementFromPoint(event.clientX, event.clientY)));
    });

    window.addEventListener("pointerup", (event) => {
      if (pointer?.id === event.pointerId) finishDrop(dropTarget(document.elementFromPoint(event.clientX, event.clientY)));
    });

    window.addEventListener("pointercancel", (event) => {
      if (pointer?.id === event.pointerId) endDrag();
    });
  }

  // =========================================================================
  // Event Delegation & Interactions
  // =========================================================================
  function bindEvents() {
    const appRoot = document.getElementById("app");
    if (appRoot) bindAegirBoardDrag(appRoot);

    document.addEventListener("click", (e) => {
      const dbRef = e.target.closest("[data-db-ref]");
      if (dbRef) {
        void openDbReference(dbRef);
        return;
      }

      const clearSearch = e.target.closest(".picker-fields [data-clear-search]");
      if (clearSearch) {
        const field = document.getElementById("aegir-catalog-search");
        if (field) {
          field.value = "";
          field.focus();
          updateCatalogSearchInPlace(field, false);
        }
        return;
      }

      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;
      if (phoneView.panel && ["load-preset", "load-saved-preset"].includes(action)) phoneView.close();

      if (action === "dismiss-toast") {
        ui.toast = "";
        ui.manualShareUrl = "";
        renderNotice();
      } else if (action === "step-number") {
        const field = document.getElementById(btn.dataset.field);
        if (field) {
          commitStepperNumber(field, Number(field.getAttribute("aria-valuenow")) + Number(btn.dataset.delta));
        }
      } else if (action === "new-empty-board" || action === "clear-board") {
        aegirState.units = [];
        aegirState.targetUid = "";
        if (action === "new-empty-board") {
          aegirState.mapId = "";
          aegirState.boardCols = 5;
          aegirState.boardRows = 4;
          aegirState.disabledCells = [];
          aegirState.highCells = [];
        }
        aegirState.seaborn = { enabled: false, x: null, y: null, freePlace: true, pinned: false };
        ui.activePresetId = "";
        ui.selectedUid = "";
        ui.terrainEditMode = false;
        ui.comparison = null;
        ui.optNotice = "";
        showToast(action === "new-empty-board" ? "已新建空白棋盘，可从下方干员目录添加干员。" : "已清空阵容。");
        commitState();
        renderApp();
      } else if (action === "undo-board") {
        undoLastChange();
      } else if (action === "toggle-terrain-mode") {
        ui.terrainEditMode = !ui.terrainEditMode;
        renderApp();
      } else if (action === "cell-click") {
        const cx = Number(btn.dataset.x);
        const cy = Number(btn.dataset.y);
        const key = `${cx},${cy}`;
        const bm = aegirGetBoardMeta(aegirState);

        if (ui.terrainEditMode && !bm.map) {
          const list = new Set(aegirState.disabledCells || []);
          if (list.has(key)) {
            list.delete(key);
          } else {
            list.add(key);
            for (const u of aegirState.units) {
              if (u.zone === "board" && u.x === cx && u.y === cy) {
                u.x = null;
                u.y = null;
                u.pinPos = false;
              }
            }
          }
          aegirState.disabledCells = [...list];
          ui.activePresetId = "";
          commitState();
          renderApp();
          return;
        }

        if (phoneView.tapCell(btn, cx, cy, moveOrSwapUnit)) return;
        if (btn.dataset.cellUid) {
          ui.selectedUid = btn.dataset.cellUid;
          renderApp();
        }
      } else if (action === "export-json") {
        const json = JSON.stringify({ v: 1, kind: "aegir", state: aegirState }, null, 2);
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `arkwei-aegir-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast("已导出阿戈尔配置 JSON。");
      } else if (action === "import-json") {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = ".json,application/json";
        input.addEventListener("change", async () => {
          const file = input.files?.[0];
          if (!file) return;
          try {
            const parsed = JSON.parse(await file.text());
            aegirState = normalizeAegirState(parsed?.state || parsed);
            ui.activePresetId = "";
            ui.selectedUid = findClemntUid(aegirState.units) || aegirState.units[0]?.uid || "";
            ui.comparison = null;
            ui.optNotice = "";
            showToast(`已导入配置：${file.name}`);
            commitState();
            renderApp();
          } catch {
            showToast("JSON 格式无效，导入失败。");
          }
        });
        input.click();
      } else if (action === "share-config") {
        try {
          const token = encodeAegirShareConfig(aegirState);
          const url = location.protocol === "file:" ? `https://arkwei.yinkuns7.top/aegir.html#cfg=${token}` : `${window.location.origin}${window.location.pathname}#cfg=${token}`;
          setToolUrl(`#cfg=${token}`);
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(url).then(
              () => showToast("已复制阿戈尔配置分享链接！"),
              () => showToast("请手动复制下方分享链接：", url)
            );
          } else {
            showToast("请手动复制下方分享链接：", url);
          }
        } catch {
          showToast("生成分享链接失败。");
        }
      } else if (action === "open-battlefield-picker") {
        renderBattlefieldDialog();
        document.getElementById("battlefield-dialog")?.showModal();
      } else if (action === "close-battlefield-picker") {
        document.getElementById("battlefield-dialog")?.close();
      } else if (action === "mirror-map") {
        mirrorBattlefield(aegirState);
        ui.activePresetId = "";
        ui.comparison = null;
        ui.optNotice = "";
        ui.terrainEditMode = false;
        commitState();
        renderApp();
      } else if (action === "select-map") {
        switchMapOrSize(btn.dataset.mapId || "", 5, 4);
        document.getElementById("battlefield-dialog")?.close();
      } else if (action === "load-preset") {
        const preset = AEGIR_PRESETS.find((p) => p.id === btn.dataset.presetId);
        if (!preset) return;
        aegirState = normalizeAegirState(preset.state);
        ui.activePresetId = preset.id;
        ui.selectedUid = findClemntUid(aegirState.units) || aegirState.units[0]?.uid || "";
        ui.comparison = null;
        ui.optNotice = "";
        ui.terrainEditMode = false;
        showToast(`已载入预设：${preset.name}`);
        commitState();
        renderApp();
      } else if (action === "load-saved-preset") {
        const preset = savedPresets.find((p) => p.id === btn.dataset.presetId);
        if (!preset) return;
        aegirState = normalizeAegirState(preset.state);
        ui.activePresetId = preset.id;
        ui.selectedUid = findClemntUid(aegirState.units) || aegirState.units[0]?.uid || "";
        ui.comparison = null;
        ui.optNotice = "";
        ui.terrainEditMode = false;
        showToast(`已载入自定义预设：${preset.name}`);
        commitState();
        renderApp();
      } else if (action === "open-save-preset") {
        ui.presetDialogMode = "save";
        const dlg = document.getElementById("preset-dialog");
        document.getElementById("preset-dialog-title").textContent = "保存当前阿戈尔预设";
        document.getElementById("preset-name-field").hidden = false;
        document.getElementById("preset-delete-message").hidden = true;
        document.getElementById("preset-submit").textContent = "确认保存";
        document.getElementById("preset-error").textContent = "";
        const inp = document.getElementById("preset-name");
        inp.value = "";
        dlg?.showModal();
        inp?.focus();
      } else if (action === "open-delete-preset") {
        const preset = savedPresets.find((p) => p.id === btn.dataset.presetId);
        if (!preset) return;
        ui.presetDialogMode = "delete";
        ui.presetDeleteId = preset.id;
        const dlg = document.getElementById("preset-dialog");
        document.getElementById("preset-dialog-title").textContent = "删除自定义预设";
        document.getElementById("preset-name-field").hidden = true;
        const msg = document.getElementById("preset-delete-message");
        msg.hidden = false;
        msg.textContent = `确认删除预设「${preset.name}」吗？此操作无法撤销。`;
        document.getElementById("preset-submit").textContent = "确认删除";
        document.getElementById("preset-error").textContent = "";
        dlg?.showModal();
      } else if (action === "set-cold") {
        aegirState.cold = btn.dataset.mode === "none" ? "none" : "cold";
        ui.activePresetId = "";
        ui.optNotice = "";
        commitState();
        renderApp();
      } else if (action === "set-skadi-skill" || action === "set-cetsyr-skill") {
        const field = action === "set-skadi-skill" ? "skadiSkill" : "cetsyrSkill";
        aegirState[field] = btn.dataset.skill === "s3" ? "s3" : "s2";
        ui.activePresetId = "";
        commitState();
        renderApp();
      } else if (action === "auto-seaborn") {
        aegirState.seaborn.pinned = false;
        syncSeabornWithSkadi(aegirState);
        showToast(aegirState.seaborn.x !== null ? "已自动为海嗣选择最佳空闲鼓舞位置。" : "当前无可用空位或场上无浊心斯卡蒂");
        commitState();
        renderApp();
      } else if (action === "set-objective") {
        ui.objective = btn.dataset.obj || "carry_atk";
        renderApp();
      } else if (action === "toggle-more-settings") {
        ui.showMoreSettings = !ui.showMoreSettings;
        renderApp();
      } else if (action === "toggle-layer") {
        const layer = btn.dataset.layer;
        if (Object.prototype.hasOwnProperty.call(ui.layers, layer)) {
          ui.layers[layer] = !ui.layers[layer];
          renderApp();
        }
      } else if (action === "optimize-board" || action === "run-optimize") {
        if (ui.optPending) return;
        const beforeAtk = latestSim?.targetReport?.effectiveTotalAtk || 0;
        const beforeDps = latestSim ? (computeAegirClemntDps(latestSim)?.dps || 0) : 0;
        const result = optimizeAegirLayout(aegirState, {
          objective: ui.objective,
          requireSkillful: ui.requireSkillful,
        });
        aegirState = normalizeAegirState(result.state);
        ui.activePresetId = "";
        ui.optTone = "ok";
        const afterAtk = result.sim.targetReport?.effectiveTotalAtk || 0;
        const afterDps = computeAegirClemntDps(result.sim)?.dps || 0;
        if (ui.objective === "carry_dps") {
          const dDps = Math.round(afterDps - beforeDps);
          ui.optNotice = `场上最优（${result.elapsedMs}ms）：克莱门莎木桩 DPS ${aegirFormatNum(beforeDps)} → ${aegirFormatNum(afterDps)}（${dDps >= 0 ? `+${aegirFormatNum(dDps)}` : aegirFormatNum(dDps)}），总攻 ${aegirFormatNum(afterAtk)}${result.sim.targetReport?.hasSkillful ? " · 已命中灵巧" : ""}`;
        } else {
          const delta = Math.round(afterAtk - beforeAtk);
          ui.optNotice = `场上最优（${result.elapsedMs}ms，评估 ${result.evaluations} 次）：克莱门莎总攻 ${aegirFormatNum(beforeAtk)} → ${aegirFormatNum(afterAtk)}（${delta >= 0 ? `+${aegirFormatNum(delta)}` : aegirFormatNum(delta)}）${afterDps > 0 ? ` · 木桩 DPS ${aegirFormatNum(afterDps)}` : ""}${result.sim.targetReport?.hasSkillful ? " · 已命中灵巧" : ""}`;
        }
        commitState();
        renderApp();
      } else if (action === "optimize-roster") {
        if (ui.optPending) return;
        const meta = getAegirRosterOptimizationMeta(aegirState, AEGIR_MAX_ROSTER_EXTRA_UNITS);
        if (meta.exceedsLimit) {
          const maxPool = meta.targetCount + meta.maxExtra;
          const overflow = meta.poolCount - maxPool;
          ui.optTone = "warn";
          ui.optNotice = `当前场上与整备区共 ${meta.poolCount} 人，超出 ${meta.targetCount} 人口优选上限（最多多出 ${meta.maxExtra} 名备选，即 ${maxPool} 人），不予计算。请先将 ${overflow} 名干员拖至待摆放区或移除后再试。`;
          renderApp();
          return;
        }
        if (meta.benchIndices.length === 0 && !meta.isOverPop) {
          ui.optTone = "warn";
          ui.optNotice = "整备区暂无备选干员，可直接点击「优化场上站位」。";
          renderApp();
          return;
        }

        const sourceRef = aegirState;
        const snapshot = aegirDeepClone(sourceRef);
        const beforeAtk = latestSim?.targetReport?.effectiveTotalAtk || 0;
        const beforeDps = latestSim ? (computeAegirClemntDps(latestSim)?.dps || 0) : 0;

        ui.optPending = true;
        ui.optTone = "ok";
        ui.optNotice = `正在从场上与整备区（${meta.poolCount} 选 ${meta.targetCount}）优选最优阵容…`;
        renderApp();

        window.setTimeout(() => {
          ui.optPending = false;
          if (aegirState !== sourceRef) {
            renderApp();
            return;
          }
          const result = optimizeAegirRosterLayout(snapshot, {
            objective: ui.objective,
            requireSkillful: ui.requireSkillful,
            maxExtra: AEGIR_MAX_ROSTER_EXTRA_UNITS,
          });
          if (result.status === "too_many") {
            const maxPool = result.targetCount + result.maxExtra;
            ui.optTone = "warn";
            ui.optNotice = `当前场上与整备区共 ${result.poolCount} 人，超出优选上限（${maxPool} 人），不予计算。`;
          } else if (result.improved) {
            aegirState = normalizeAegirState(result.state);
            ui.activePresetId = "";
            ui.optTone = "ok";
            const swaps = [];
            if (result.movedToBoard.length) swaps.push(`上场：${result.movedToBoard.join("、")}`);
            if (result.movedToBench.length) swaps.push(`移入整备区：${result.movedToBench.join("、")}`);
            const swapNote = swaps.length ? `（${swaps.join("；")}）` : "";
            const afterAtk = result.sim.targetReport?.effectiveTotalAtk || 0;
            const afterDps = computeAegirClemntDps(result.sim)?.dps || 0;
            if (ui.objective === "carry_dps") {
              ui.optNotice = `已从 ${result.poolCount} 人中优选 ${result.targetCount} 人上场${swapNote}。木桩 DPS ${aegirFormatNum(beforeDps)} → ${aegirFormatNum(afterDps)}，总攻 ${aegirFormatNum(afterAtk)}。`;
            } else {
              ui.optNotice = `已从 ${result.poolCount} 人中优选 ${result.targetCount} 人上场${swapNote}。克莱门莎总攻 ${aegirFormatNum(beforeAtk)} → ${aegirFormatNum(afterAtk)}${afterDps > 0 ? `，木桩 DPS ${aegirFormatNum(afterDps)}` : ""}。`;
            }
            commitState();
          } else {
            ui.optTone = "ok";
            const afterAtk = result.sim.targetReport?.effectiveTotalAtk || 0;
            const afterDps = computeAegirClemntDps(result.sim)?.dps || 0;
            ui.optNotice = `已评估 ${result.poolCount} 选 ${result.targetCount} 共 ${result.evaluatedCombinations} 种组合：克莱门莎保持总攻 ${aegirFormatNum(afterAtk)}${afterDps > 0 ? ` / 木桩 DPS ${aegirFormatNum(afterDps)}` : ""}，保留当前阵容。`;
          }
          renderApp();
        }, 0);
      } else if (action === "compare-strategies") {
        ui.comparison = compareAegirStrategies(aegirState, {
          objective: ui.objective,
          requireSkillful: ui.requireSkillful,
        });
        renderApp();
      } else if (action === "close-compare") {
        ui.comparison = null;
        renderApp();
      } else if (action === "apply-compare") {
        const idx = Number(btn.dataset.compareIdx);
        const chosen = ui.comparison?.[idx];
        if (!chosen) return;
        aegirState = normalizeAegirState(chosen.state);
        ui.activePresetId = "";
        ui.optTone = "ok";
        ui.optNotice = `已应用「${chosen.title}」：克莱门莎终态有效攻击力 ${aegirFormatNum(chosen.sim.targetReport?.effectiveTotalAtk || 0)}`;
        commitState();
        renderApp();
      } else if (action === "rotate-unit") {
        e.stopPropagation();
        const u = aegirState.units.find((x) => x.uid === btn.dataset.uid);
        if (!u) return;
        u.facing = AEGIR_CLOCKWISE[u.facing] || "right";
        ui.selectedUid = u.uid;
        ui.activePresetId = "";
        commitState();
        renderApp();
      } else if (action === "select-unit") {
        ui.selectedUid = btn.dataset.uid || "";
        renderApp();
      } else if (action === "toggle-settlement") {
        ui.showSettlement = !ui.showSettlement;
        renderApp();
      } else if (action === "toggle-carry-math") {
        ui.showCarryMath = !ui.showCarryMath;
        renderApp();
      } else if (action === "unit-quality") {
        const u = aegirState.units.find((x) => x.uid === ui.selectedUid);
        if (!u) return;
        u.quality = btn.dataset.quality === "initial" ? "initial" : "elite";
        const op = aegirGetOperator(u.opId);
        const maxLv = getMaxModuleLevel(op.tier, u.quality === "elite" ? "elite" : "normal");
        if (maxLv === 0) {
          u.moduleLevel = 0;
        } else if (AEGIR_CONFIGURABLE_SET.has(u.opId) && !u.moduleCode) {
          const def = aegirDefaultModuleFor(u.opId, u.quality);
          u.moduleCode = def.moduleCode;
          u.moduleLevel = def.moduleLevel;
        } else if (u.moduleLevel > maxLv) {
          u.moduleLevel = maxLv;
        }
        ui.activePresetId = "";
        commitState();
        renderApp();
      } else if (action === "unit-facing") {
        const u = aegirState.units.find((x) => x.uid === ui.selectedUid);
        if (!u) return;
        u.facing = Object.prototype.hasOwnProperty.call(AEGIR_DIRECTIONS, btn.dataset.facing) ? btn.dataset.facing : "right";
        ui.activePresetId = "";
        commitState();
        renderApp();
      } else if (action === "toggle-pin-pos") {
        const u = aegirState.units.find((x) => x.uid === ui.selectedUid);
        if (!u) return;
        u.pinPos = !u.pinPos;
        commitState();
        renderApp();
      } else if (action === "toggle-pin-facing") {
        const u = aegirState.units.find((x) => x.uid === ui.selectedUid);
        if (!u) return;
        u.pinFacing = !u.pinFacing;
        commitState();
        renderApp();
      } else if (action === "toggle-transfer") {
        const u = aegirState.units.find((x) => x.uid === ui.selectedUid);
        if (!u) return;
        u.equipment = aegirToggleTransfer(u.equipment, btn.dataset.bond, false);
        ui.activePresetId = "";
        commitState();
        renderApp();
      } else if (action === "unit-equip-variant") {
        const u = aegirState.units.find((x) => x.uid === ui.selectedUid);
        if (!u) return;
        const slotIdx = Number(btn.dataset.slot);
        const eqId = btn.dataset.eqId || "";
        if (!Number.isInteger(slotIdx) || !AEGIR_EQUIP_MAP.has(eqId)) return;
        const next = [u.equipment[0] || "", u.equipment[1] || ""];
        next[slotIdx] = eqId;
        u.equipment = next.filter(Boolean).slice(0, 2);
        ui.activePresetId = "";
        commitState();
        renderApp();
      } else if (action === "toggle-zone") {
        const u = aegirState.units.find((x) => x.uid === ui.selectedUid);
        if (!u) return;
        const isPlaced = u.zone === "board" && Number.isInteger(u.x) && Number.isInteger(u.y);
        if (isPlaced) {
          u.zone = "bench";
          u.x = null;
          u.y = null;
          u.pinPos = false;
        } else {
          const bm = aegirGetBoardMeta(aegirState);
          const placedUnits = aegirState.units.filter((x) => x.zone === "board" && Number.isInteger(x.x) && Number.isInteger(x.y));
          const st = aegirGetOpStats(u.opId);
          const occ = new Set(placedUnits.map((x) => `${x.x},${x.y}`));
          if (aegirState.seaborn.enabled && aegirState.seaborn.x !== null && aegirState.seaborn.y !== null) {
            occ.add(`${aegirState.seaborn.x},${aegirState.seaborn.y}`);
          }
          const slot = findFirstLegalEmptyCell(st?.position || "MELEE", bm, occ);
          if (!slot) {
            showToast("当前地图没有符合该干员地形的空部署格。");
            return;
          }
          u.zone = "board";
          u.x = slot.x;
          u.y = slot.y;
        }
        ui.activePresetId = "";
        ui.optNotice = "";
        commitState();
        renderApp();
      } else if (action === "remove-unit") {
        const targetUid = btn.dataset.uid || ui.selectedUid;
        aegirState.units = aegirState.units.filter((x) => x.uid !== targetUid);
        if (ui.selectedUid === targetUid) {
          ui.selectedUid = findClemntUid(aegirState.units) || aegirState.units[0]?.uid || "";
        }
        ui.activePresetId = "";
        ui.optNotice = "";
        commitState();
        renderApp();
      } else if (action === "set-catalog-filter") {
        ui.catalogFilter = btn.dataset.filter || "aegir";
        ui.catalogQuery = "";
        renderApp();
        const catalog = document.getElementById("operator-catalog");
        if (catalog) catalog.scrollTop = 0;
      } else if (action === "add-operator") {
        const cell = phoneView.cell;
        if (phoneView.panel) phoneView.close();
        addOperatorToLineup(btn.dataset.op, cell);
      }
    });

    // Inputs & live 0-999 sliders
    document.addEventListener("input", (e) => {
      const el = e.target;
      if (el.id === "aegir-catalog-search") {
        updateCatalogSearchInPlace(el, e.isComposing);
        return;
      }
      if (el.matches("[data-number]") && !e.isComposing) {
        commitStepperNumber(el, el.value);
        return;
      }
      if (el.dataset.range) {
        const key = el.dataset.range;
        aegirState[key] = aegirClampInt(el.value, 0, AEGIR_MAX_STACKS, 0);
        ui.activePresetId = "";
        renderApp({ skipControls: true });
        return;
      }
      if (el.dataset.num) {
        const key = el.dataset.num;
        aegirState[key] = aegirClampInt(el.value, 0, AEGIR_MAX_STACKS, 0);
        ui.activePresetId = "";
        renderApp({ skipControls: true });
      }
    });

    document.addEventListener("compositionend", (e) => {
      const el = e.target;
      if (el.id === "aegir-catalog-search") updateCatalogSearchInPlace(el, false);
      if (el.matches("[data-number]")) commitStepperNumber(el, el.value);
    });

    document.addEventListener("change", (e) => {
      const el = e.target;
      if (el.dataset.toggle) {
        const key = el.dataset.toggle;
        if (key === "requireSkillful") {
          ui.requireSkillful = el.checked;
        }
        renderApp();
      }
    });

    // Hover highlighting for devour chain paths
    document.addEventListener("pointerover", (e) => {
      const cell = e.target.closest(".aegir-cell[data-cell-uid]");
      const nextUid = cell?.dataset.cellUid || "";
      if (nextUid !== ui.hoverUid) {
        ui.hoverUid = nextUid;
        if (latestSim) drawDevourSvgOverlay(latestSim);
        const stage = document.getElementById("aegir-board-stage");
        if (stage && latestSim) {
          const victims = nextUid ? new Set(latestSim.swallowedBy.get(nextUid) || []) : null;
          for (const c of stage.querySelectorAll(".aegir-cell[data-cell-uid]")) {
            const cuid = c.dataset.cellUid;
            c.classList.toggle("is-hover-actor", Boolean(nextUid && cuid === nextUid));
            c.classList.toggle("is-hover-victim", Boolean(victims && victims.has(cuid)));
          }
        }
      }
    });

    document.addEventListener("pointerout", (e) => {
      if (!e.relatedTarget || !e.relatedTarget.closest?.(".aegir-cell[data-cell-uid]")) {
        if (ui.hoverUid) {
          ui.hoverUid = "";
          if (latestSim) drawDevourSvgOverlay(latestSim);
          const stage = document.getElementById("aegir-board-stage");
          if (stage) {
            for (const c of stage.querySelectorAll(".is-hover-actor, .is-hover-victim")) {
              c.classList.remove("is-hover-actor", "is-hover-victim");
            }
          }
        }
      }
    });

    // Keyboard shortcuts: Ctrl/Cmd+Z undo, R clockwise rotate, Arrow keys set facing
    window.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || document.querySelector("dialog[open]")) return;
      const input = document.activeElement;
      if (input?.matches("[data-number]")) {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          commitStepperNumber(input, Number(input.getAttribute("aria-valuenow")) + (e.key === "ArrowUp" ? 1 : -1));
        }
        return;
      }
      if (input?.matches("input, textarea, select")) return;
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "z") {
        if (undoLastChange()) e.preventDefault();
        return;
      }
      const u = aegirState.units.find((x) => x.uid === ui.selectedUid && x.zone === "board" && Number.isInteger(x.x));
      if (!u) return;
      if (e.key === "r" || e.key === "R") {
        u.facing = AEGIR_CLOCKWISE[u.facing] || "right";
        ui.activePresetId = "";
        commitState();
        renderApp();
        return;
      }
      const keyMap = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
      if (keyMap[e.key]) {
        e.preventDefault();
        u.facing = keyMap[e.key];
        ui.activePresetId = "";
        commitState();
        renderApp();
      }
    });

    // Preset save/delete dialog
    const presetDialog = document.getElementById("preset-dialog");
    const presetForm = presetDialog?.querySelector("form");
    document.getElementById("preset-cancel")?.addEventListener("click", () => presetDialog?.close());
    presetForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (ui.presetDialogMode === "delete") {
        savedPresets = savedPresets.filter((p) => p.id !== ui.presetDeleteId);
        if (ui.activePresetId === ui.presetDeleteId) ui.activePresetId = "";
        persistSavedPresets();
        presetDialog.close();
        showToast("已删除自定义预设。");
        renderApp();
        return;
      }
      const name = (document.getElementById("preset-name")?.value || "").trim();
      if (!name) {
        document.getElementById("preset-error").textContent = "请输入预设名称。";
        return;
      }
      const id = `saved_${Date.now().toString(36)}`;
      savedPresets.push({ id, name, state: aegirDeepClone(aegirState) });
      ui.activePresetId = id;
      persistSavedPresets();
      presetDialog.close();
      showToast(`已保存预设「${name}」`);
      renderApp();
    });
  }

  function startAegir() {
    const root = document.getElementById("aegir-interface");
    if (root) bindCustomSelects(root, handleCustomSelectChange);
    bindToolTopbar("aegir-notice");
    window.addEventListener("resize", () => {
      if (latestSim) drawDevourSvgOverlay(latestSim);
    }, { passive: true });
    bindEvents();
    renderApp();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startAegir, {once:true});
  else startAegir();
}


})();
