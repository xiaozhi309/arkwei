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


// --- src/engine.mjs ---
const DIRECTIONS = {
  up: { dx: 0, dy: -1, label: "上", arrow: "↑" },
  down: { dx: 0, dy: 1, label: "下", arrow: "↓" },
  left: { dx: -1, dy: 0, label: "左", arrow: "←" },
  right: { dx: 1, dy: 0, label: "右", arrow: "→" },
};
const EVENT_LABELS = {
  casts: "开启技能",
  sleepStun: "沉睡/眩晕",
  deploy: "干员部署",
  kills: "本人击倒",
  nearKills: "范围内敌倒",
  element: "元素爆发",
  freeze: "范围内冻结",
  fear: "范围内恐惧",
  nearDeploy: "范围内友方部署",
  falls: "本人倒地/替换",
  switches: "倒地召援",
  gearHits: "补剂造成伤害",
  gain: "获得干员触发",
};

const BATTLE_EVENT_MAP = {
  gar_event_battlestart: "start",
  gar_event_onstart: "deploy",
  gar_event_useskill: "casts",
  gar_event_selfkillenemy: "kills",
  gar_event_enemykilled_inrange: "nearKills",
  gar_event_allyenemy_sleepstun_inrange: "sleepStun",
  gar_event_enemy_epbreak_inrange: "element",
  gar_event_onstart_inrange: "nearDeploy",
  gar_event_selfdead: "falls",
};

const SERVER_STACK_TYPES = new Set([
  "SERVER_ADD_BOND",
  "SERVER_ADD_BOND_CHESS_ALL",
  "SERVER_ADD_BOND_UPGRADE_LAYER",
  "SERVER_ADD_BOND_METHOD",
  "SERVER_ADD_BOND_ACTIVATED_MOST_LAYER",
  "SERVER_ADD_BOND_POSITION",
  "SERVER_ADD_BOND_POSITION_COUNT_SELL_PRICE",
  "SERVER_ADD_ACTIVATED_BOND_BY_ALIVE_CHAR",
  "SERVER_ADD_BOND_BOARD_EQUIP_CHAR",
  "SERVER_ADD_BOND_IN_HAND",
  "SERVER_ADD_BOND_BOARD_SELL_PRICE",
  "SERVER_SELF_SELL_PRICE_DELTA",
  "SERVER_ADD_BOND_ROUND_COIN_COST",
  "SERVER_ADD_REFRESH_CNT_MULTIPLIER_BOND_LAYER",
  "SERVER_GAIN_BOND_LAYER_BY_REFRESH_CNT",
  "SERVER_CONVERT_TEMP_BOND",
  "SERVER_CONVERT_TEMP_BOND_BY_BOND_CHAR",
  "SERVER_TRIGGER_ANOTHER",
  "SERVER_TRIGGER_FRONT_COUNT",
  "SERVER_FRONT_SAME_EFFECT_PREP_FIN",
]);

// Quick lookup maps
const OP_MAP = new Map(GAME_DATA.operators.map((op) => [op.id, op]));
const BOND_MAP = new Map(GAME_DATA.bonds.map((b) => [b.id, b]));
const EQUIP_MAP = new Map(GAME_DATA.equipment.map((eq) => [eq.id, eq]));
const STRATEGY_MAP = new Map(GAME_DATA.strategies.map((s) => [s.id, s]));

// Map each convertible bondId -> default base & advanced equipment id
const ISOMORPHISM_ITEM_ID = "chess_item_6_03_e_a";
const BOND_GRANT_EQUIPS = (() => {
  const map = new Map();
  for (const eq of GAME_DATA.equipment) {
    if (!eq.grantsBond) continue;
    const cur = map.get(eq.grantsBond) || { base: null, advanced: null, all: [] };
    cur.all.push(eq);
    if (eq.quality === "base" && !cur.base) cur.base = eq;
    if (eq.quality === "advanced" && !cur.advanced) cur.advanced = eq;
    map.set(eq.grantsBond, cur);
  }
  return map;
})();
function getOperator(opId) {
  return OP_MAP.get(opId) || null;
}
function getBond(bondId) {
  return BOND_MAP.get(bondId) || null;
}
function getEquipment(eqId) {
  return EQUIP_MAP.get(eqId) || null;
}
function getStrategy(strategyId) {
  return STRATEGY_MAP.get(strategyId) || null;
}
function splitIds(str) {
  return typeof str === "string" ? str.split(",").map((s) => s.trim()).filter(Boolean) : [];
}
function applyRounding(value, mode = "ceil") {
  // Precision guard against IEEE-754 drift (e.g. 10 * 1.7000000000000002 -> 17)
  const clean = Number(value.toFixed(9));
  if (mode === "floor") return Math.floor(clean);
  if (mode === "round") return Math.round(clean);
  return Math.ceil(clean);
}
function classifyTrait(trait) {
  const p = trait.params || {};
  if (trait.recipientTrait?.params?.extra_cnt) return "extra";
  if (trait.recipientTrait?.params?.bond_add_type === "by_count") return "grant";
  if (p.key?.endsWith("bondstackmax") && (p.max_factor || p.max_add)) return "cap";
  if (p.ex_bond_cnt && p.key?.endsWith("ursusexbondcnt")) return "ursus";
  if (p.bond_add_type === "by_count") return "battle";
  if (SERVER_STACK_TYPES.has(trait.effectType)) return "server";
  return null;
}
function getBattleEventKey(params = {}) {
  if (params.switch_bond_id) return "switches";
  if (params.garrison_event_key === "gar_event_enemy_abflag_inrange") {
    return params.check_ab_flag === 33 ? "fear" : "freeze";
  }
  if (BATTLE_EVENT_MAP[params.garrison_event_key]) {
    return BATTLE_EVENT_MAP[params.garrison_event_key];
  }
  if (params.temp_stack_count_add) return "gearHits";
  return "";
}

/**
 * Helper to toggle Isomorphism (变形同构体 + 盟约信物) on a unit copy
 */
function toggleUnitIsomorphismBond(unit, bondId) {
  const op = getOperator(unit.opId);
  if (!op) return unit.equipment || [];
  const state = op.states[unit.quality || "elite"];
  const maxSlots = state.slots ?? 2;
  if (state.bonds.includes(bondId)) return unit.equipment || [];

  const grantEntry = BOND_GRANT_EQUIPS.get(bondId);
  const grantItem = grantEntry?.base || grantEntry?.advanced;
  if (!grantItem || maxSlots < 2) return unit.equipment || [];

  let eqIds = [...(unit.equipment || [])].filter((id) => EQUIP_MAP.has(id));
  const hasIso = eqIds.some((id) => EQUIP_MAP.get(id)?.copiesEquipmentBonds);
  const existingIdx = eqIds.findIndex((id) => EQUIP_MAP.get(id)?.grantsBond === bondId);

  if (hasIso && existingIdx >= 0) {
    // Remove this converted bond
    eqIds.splice(existingIdx, 1);
    const stillHasGrant = eqIds.some((id) => EQUIP_MAP.get(id)?.grantsBond);
    if (!stillHasGrant) {
      eqIds = eqIds.filter((id) => !EQUIP_MAP.get(id)?.copiesEquipmentBonds);
    }
    return eqIds;
  }

  // Ensure变形同构体 is equipped
  if (!hasIso) {
    eqIds.unshift(ISOMORPHISM_ITEM_ID);
  }
  if (existingIdx < 0) {
    if (eqIds.length < maxSlots) {
      eqIds.push(grantItem.id);
    } else {
      // Replace the last bond-granting or non-iso slot
      let replaceIdx = -1;
      for (let i = eqIds.length - 1; i >= 0; i--) {
        if (!EQUIP_MAP.get(eqIds[i])?.copiesEquipmentBonds) {
          replaceIdx = i;
          break;
        }
      }
      if (replaceIdx >= 0) eqIds[replaceIdx] = grantItem.id;
    }
  }
  return eqIds.slice(0, maxSlots);
}

/**
 * Spatial check: is `receiver` at `offset` steps in `source`'s facing direction?
 * offset = 1 -> 身前一格; offset = 2 -> 身前两格; offset = -1 -> 身后一格
 */
function isAtFacingOffset(source, receiver, offset = 1) {
  if (!source.hasPos || !receiver.hasPos || source.uid === receiver.uid) return false;
  const dir = DIRECTIONS[source.facing] || DIRECTIONS.right;
  return source.x + dir.dx * offset === receiver.x && source.y + dir.dy * offset === receiver.y;
}

/**
 * Spatial check: is `receiver` in `source`'s 8-surrounding tiles (Chebyshev distance === 1)?
 */
function isInSurrounding8(source, receiver) {
  if (!source.hasPos || !receiver.hasPos || source.uid === receiver.uid) return false;
  return Math.max(Math.abs(source.x - receiver.x), Math.abs(source.y - receiver.y)) === 1;
}
const MAX_ROUND = 15;
const MAX_POPULATION = 9;
const MAX_COVENANT_STACKS = 999;
const BASE_SALE_PRICE = 1;
function getUnitSalePriceMeta(op, quality = "elite", traitDisabled = false) {
  const prepQuality = quality === "initial" ? "initial" : "elite";
  const traits = traitDisabled ? [] : (op?.states?.[prepQuality]?.traits || []);
  const fixedTrait = traits.find(
    (t) => t.effectType === "SERVER_SELF_SELL_PRICE_FIXED" && Number.isFinite(t.params?.price)
  );
  const deltaTrait = traits.find(
    (t) => t.effectType === "SERVER_SELF_SELL_PRICE_DELTA" && Number.isFinite(t.params?.count)
  );
  const defaultSalePrice = fixedTrait ? fixedTrait.params.price : BASE_SALE_PRICE;
  const growthDelta = deltaTrait ? deltaTrait.params.count : 0;
  const maxSalePrice = deltaTrait ? BASE_SALE_PRICE + (deltaTrait.params?.max || 0) : null;
  return {
    defaultSalePrice,
    isFixedTrait: Boolean(fixedTrait),
    isGrowthTrait: Boolean(deltaTrait),
    growthDelta,
    maxSalePrice,
  };
}
function clampInteger(value, min, max, fallback) {
  const number = typeof value === "number" || (typeof value === "string" && value.trim())
    ? Number(value)
    : NaN;
  return Number.isNaN(number) ? fallback : Math.max(min, Math.min(max, Math.trunc(number)));
}

/**
 * Main stack simulation function for a single round
 */
function simulateRound(rawState) {
  const round = clampInteger(rawState.round, 1, MAX_ROUND, 14);
  const maxPopulation = clampInteger(rawState.maxPopulation, 1, MAX_POPULATION, MAX_POPULATION);
  const map = getBattlefieldMap(rawState.mapId);
  const boardCols = map?.cols ?? clampInteger(rawState.boardCols, 2, 8, 3);
  const boardRows = map?.rows ?? clampInteger(rawState.boardRows, 2, 8, 3);
  const disabledSet = new Set(map?.disabledCells ?? rawState.disabledCells ?? []);
  const strategy = getStrategy(rawState.strategyId) || null;
  const strategyTargetUid = rawState.strategyTargetUid || "";
  const capJumpMode = Boolean(rawState.capJumpMode ?? true);

  const rules = {
    rounding: rawState.rules?.rounding || "ceil",
    capOrder: rawState.rules?.capOrder || "mult_first",
    warfarinLastProc: rawState.rules?.warfarinLastProc || "always",
    duplicateGrantRule: rawState.rules?.duplicateGrantRule || "by_tier", // "by_tier" | "per_copy" | "highest_only"
    stackCapBoosts: rawState.rules?.stackCapBoosts !== false, // multiple M3 / VVAN / SilverAsh stack
    amiyaAfterCap: Boolean(rawState.rules?.amiyaAfterCap),
  };

  const globalEvents = {
    casts: 100,
    sleepStun: 0,
    deploy: 1,
    kills: 0,
    nearKills: 0,
    element: 0,
    freeze: 0,
    fear: 0,
    nearDeploy: 0,
    falls: 0,
    switches: 0,
    gearHits: 0,
    gain: 0,
    priorGains: 0,
    includePrep: true,
    includeNextPrepConvert: false,
    shopLevel: 0,
    refreshes: 0,
    obtained: 0,
    spent: 0,
    survivors: 0,
    ...(rawState.globalEvents || {}),
  };

  // 1. Instantiate copy records & copy labels ("华法琳 1", "华法琳 2")
  const opCounts = new Map();
  for (const u of rawState.units || []) {
    opCounts.set(u.opId, (opCounts.get(u.opId) || 0) + 1);
  }
  const opSeq = new Map();

  const units = [];
  for (const u of rawState.units || []) {
    const op = getOperator(u.opId);
    if (!op) continue;
    const seq = (opSeq.get(u.opId) || 0) + 1;
    opSeq.set(u.opId, seq);
    const hasMultiple = (opCounts.get(u.opId) || 0) > 1;
    const copyName = hasMultiple ? `${op.name} ${seq}` : op.name;

    const prepQuality = u.quality === "initial" ? "initial" : "elite";
    const tempEliteByStrategy = strategy?.id === "band_evolve" && strategyTargetUid === u.uid;
    const battleQuality = tempEliteByStrategy ? "elite" : prepQuality;

    const prepState = op.states[prepQuality];
    const battleState = op.states[battleQuality];
    const maxSlots = battleState.slots ?? 2;
    const equipObjs = (u.equipment || [])
      .map((id) => getEquipment(id))
      .filter((eq) => eq && !eq.consumable)
      .slice(0, maxSlots);

    const nativeBonds = new Set(battleState.bonds);
    const isoBonds = new Set();
    if (equipObjs.some((eq) => eq.copiesEquipmentBonds)) {
      for (const eq of equipObjs) {
        if (eq.grantsBond && !nativeBonds.has(eq.grantsBond)) {
          isoBonds.add(eq.grantsBond);
        }
      }
    }
    const allBonds = new Set([...nativeBonds, ...isoBonds]);

    const zone = u.zone === "bench" ? "bench" : "board";
    const hasPos =
      zone === "board" &&
      Number.isInteger(u.x) &&
      Number.isInteger(u.y) &&
      u.x >= 0 &&
      u.x < boardCols &&
      u.y >= 0 &&
      u.y < boardRows &&
      !disabledSet.has(`${u.x},${u.y}`);

    const saleMeta = getUnitSalePriceMeta(op, prepQuality, Boolean(u.traitDisabled));
    const salePrice = clampInteger(u.salePrice, 0, 999, saleMeta.defaultSalePrice);

    units.push({
      uid: u.uid,
      opId: op.id,
      charId: op.charId,
      opName: op.name,
      displayName: copyName,
      avatar: op.avatar,
      tier: op.tier,
      prepQuality,
      battleQuality,
      tempEliteByStrategy,
      qualityLabel: battleQuality === "elite" ? "精锐" : "普通",
      traitDisabled: Boolean(u.traitDisabled),
      zone,
      x: hasPos ? u.x : null,
      y: hasPos ? u.y : null,
      hasPos,
      facing: DIRECTIONS[u.facing] ? u.facing : "right",
      equipment: equipObjs,
      nativeBonds,
      isoBonds,
      bonds: allBonds,
      prepTraits: u.traitDisabled ? [] : prepState.traits.filter(classifyTrait),
      battleTraits: u.traitDisabled ? [] : battleState.traits.filter(classifyTrait),
      customEvents: u.customEvents || {},
      defaultSalePrice: saleMeta.defaultSalePrice,
      salePrice,
      nextSalePrice: salePrice,
      salePriceMeta: saleMeta,
    });
  }

  const fieldUnits = units.filter((u) => u.hasPos);
  const benchUnits = units.filter((u) => u.zone === "bench");
  const roster = units.filter((u) => u.hasPos || u.zone === "bench");

  // Warnings check
  const warnings = [];
  if (fieldUnits.length > maxPopulation) {
    warnings.push(`当前在场 ${fieldUnits.length} 人，已超出设定人口上限 ${maxPopulation} 人`);
  }
  const posMap = new Map();
  for (const u of fieldUnits) {
    if (u.hasPos) {
      const k = `${u.x},${u.y}`;
      if (posMap.has(k)) {
        warnings.push(`${posMap.get(k).displayName} 与 ${u.displayName} 坐标重叠 (${u.x + 1}, ${u.y + 1})`);
      }
      posMap.set(k, u);
    }
  }

  // 2. Resolve Covenant (Bond) Activation
  const bondMode = rawState.bondActivationMode || "auto"; // "auto" | "force_active" | "manual"
  const manualActiveSet = new Set(rawState.manualActiveBonds || []);
  const initialStacks = rawState.initialStacks || {};

  const harmonyActive =
    bondMode === "force_active" ||
    (bondMode === "manual" && manualActiveSet.has("maniShip")) ||
    fieldUnits.some((u) => u.bonds.has("maniShip"));

  const eliteBoardCount = fieldUnits.filter((u) => u.battleQuality === "elite").length;

  const bondViews = {};
  const totals = {};
  for (const b of GAME_DATA.bonds) {
    const pool = b.condition === "BOARD_AND_DECK" ? roster : fieldUnits;
    const matchingUnits = pool.filter((u) => u.bonds.has(b.id));
    const distinctCount =
      b.id === "suntShip"
        ? eliteBoardCount
        : new Set(matchingUnits.map((u) => u.charId)).size;
    const fieldDistinctCount =
      b.id === "suntShip"
        ? eliteBoardCount
        : new Set(fieldUnits.filter((u) => u.bonds.has(b.id)).map((u) => u.charId)).size;

    const harmonyBonus = b.category === "core" && harmonyActive && distinctCount > 0 ? 1 : 0;
    const countOffset = clampInteger(rawState.bondCountOffsets?.[b.id], 0, Number.MAX_SAFE_INTEGER, 0);
    const activationCount = distinctCount + countOffset + harmonyBonus;
    const phaseCount = b.id === "deputShip"
      ? new Set(matchingUnits.map((u) => `${u.charId}/${u.prepQuality}`)).size
      : fieldDistinctCount + harmonyBonus;

    let active = false;
    if (bondMode === "force_active") {
      active = b.id === "soloShip" ? activationCount <= 1 : true;
    } else if (bondMode === "manual") {
      active =
        manualActiveSet.has(b.id) ||
        (b.id === "soloShip" ? activationCount === 1 : activationCount >= b.minimum);
    } else {
      active = b.id === "soloShip" ? activationCount === 1 : activationCount >= b.minimum;
    }

    const hasIsoContributor = matchingUnits.some((u) => u.isoBonds.has(b.id));
    const initPerm = b.stackable ? clampInteger(initialStacks[b.id], 0, MAX_COVENANT_STACKS, 0) : 0;

    bondViews[b.id] = {
      ...b,
      distinctCount,
      countOffset,
      harmonyBonus,
      activationCount,
      phaseCount,
      active,
      hasIsoContributor,
      initialPermanent: initPerm,
    };
    totals[b.id] = {
      initial: initPerm,
      battlePerm: 0,
      battleTemp: 0,
      prepPerm: 0,
      converted: 0,
    };
  }

  // Ledger entries
  const ledger = [];
  const pushLedger = (entry) => {
    const targetBonds = [...new Set(entry.bonds || [])].filter((id) => BOND_MAP.has(id));
    if (!targetBonds.length) {
      ledger.push({ ...entry, bonds: [], appliedBonds: [], effectiveGain: 0 });
      return;
    }
    const appliedBonds = [];
    let cappedGains;
    for (const bid of targetBonds) {
      const bv = bondViews[bid];
      if (!bv.stackable) continue;
      if (entry.requiresActive !== false && !bv.active) continue;
      appliedBonds.push(bid);
      const total = totals[bid];
      const permanent = entry.permanent || 0;
      const temporary = entry.temporary || 0;
      const remaining = MAX_COVENANT_STACKS - total.initial - total.prepPerm - total.battlePerm - total.battleTemp;
      // A conversion moves stacks between the temporary and permanent totals.
      const appliedPerm = entry.phase === "convert" ? permanent : Math.min(permanent, remaining);
      const appliedTemp = entry.phase === "convert" ? temporary : Math.min(temporary, remaining - appliedPerm);
      if (appliedPerm !== permanent || appliedTemp !== temporary) {
        (cappedGains ??= {})[bid] = { permanent: appliedPerm, temporary: appliedTemp };
      }
      if (entry.phase === "prep") {
        total.prepPerm += appliedPerm;
      } else {
        total.battlePerm += appliedPerm;
        total.battleTemp += appliedTemp;
        if (entry.phase === "convert") total.converted += appliedPerm;
      }
    }
    ledger.push({
      ...entry,
      bonds: targetBonds,
      appliedBonds,
      ...(cappedGains ? { cappedGains } : {}),
      inactiveBlocked:
        entry.requiresActive !== false &&
        targetBonds.some((id) => bondViews[id]?.stackable) &&
        appliedBonds.length === 0,
    });
  };

  function getUnitEventCount(unit, eventKey, minRequired = null) {
    if (eventKey === "start") return 1;
    let custom = unit.customEvents?.[eventKey];
    if (eventKey === "casts") {
      custom = clampInteger(custom, 0, 999, null);
      if (custom !== null) return custom;
    }
    const base = custom != null && custom !== "" ? Number(custom) : Number(globalEvents[eventKey] ?? 0);
    if (capJumpMode && minRequired != null) {
      return Math.max(base, minRequired);
    }
    return Math.max(0, base);
  }

  function resolveTraitTargetBonds(trait, ownBonds, kind) {
    const p = trait.params || {};
    if (kind === "ursus") return ["ursusShip"];
    if (kind === "cap") return splitIds(p.filter_bond_ids);
    const fixed = splitIds(p.bond_id ?? p.bond ?? trait.recipientTrait?.params?.bond_id);
    if (fixed.length && fixed[0] !== "SELF") return fixed;
    if (
      ["bond_self", "bond_allinrange"].includes(p.bond_type) ||
      p.bond === "SELF" ||
      trait.effectType === "SERVER_ADD_BOND_CHESS_ALL"
    ) {
      return [...ownBonds];
    }
    return [];
  }

  // =========================================================================
  // 3. PREP & ACQUISITION PHASE SETTLEMENT (休整叠层)
  // =========================================================================
  const gainHistory = new Map();

  function runAcquisition(unit, trait, donor = unit, overrideCount = null, tagOverride = null) {
    const p = trait.params || {};
    const count = overrideCount != null ? overrideCount : getUnitEventCount(unit, "gain");
    if (count <= 0) return;

    const investView = bondViews.investShip;
    const currentInvestLayers =
      totals.investShip.initial + totals.investShip.prepPerm + totals.investShip.battlePerm;
    const investBoosts =
      investView?.active
        ? investView.effects.filter((e) => e.params?.event === "SERVER_GAIN")
        : [];

    const ids = resolveTraitTargetBonds(trait, unit.bonds, "server");
    const histKey = `${unit.uid}/${trait.id}`;
    const seen = gainHistory.get(histKey) || 0;
    const per = p.add_method === "shoplv" ? globalEvents.shopLevel * (p.multi || 1) : (p.count || 0);
    const isUpgrading = trait.effectType === "SERVER_ADD_BOND_UPGRADE_LAYER";

    let uses = 0;
    let permanent = 0;
    for (let i = 0; i < count; i++) {
      const layersNow = currentInvestLayers + (ids.includes("investShip") ? permanent : 0);
      let multTimes = 1;
      for (const b of investBoosts) {
        if ((b.params?.layer ?? 0) <= layersNow) multTimes = b.params?.count ?? 1;
      }
      for (let j = 0; j < multTimes; j++) {
        if (isUpgrading) {
          const step = Math.min(p.max_count || 7, (globalEvents.priorGains || 0) + seen + uses);
          permanent += per + (p.delta_count || 1) * step;
        } else {
          permanent += per;
        }
        uses++;
      }
    }
    if (isUpgrading) gainHistory.set(histKey, seen + uses);

    // Note: <获得时> traits specifying "无需激活盟约" (SERVER_ADD_BOND_CHESS_ALL or SERVER_ADD_BOND on SERVER_GAIN) work even before activation!
    pushLedger({
      phase: "prep",
      stageLabel: tagOverride || "获得叠层",
      actorUid: donor.uid,
      actorName: donor.displayName,
      actorQuality: donor.prepQuality === "elite" ? "精锐" : "普通",
      receiverUid: unit.uid,
      receiverName: unit.displayName,
      bonds: ids,
      requiresActive: false,
      uses,
      per,
      permanent,
      temporary: 0,
      formulaText:
        uses > count
          ? `触发 ${count} 次（投资人扩倍为 ${uses} 次）× +${per}`
          : `获得触发 ${uses} 次 × +${per}`,
    });
  }

  function runPrepTrait(unit, trait, stageLabel, donor = unit) {
    const p = trait.params || {};
    const eff = trait.effectType;
    if (unit.zone === "bench" && p.conditionkey === "character_target_inboard") {
      return;
    }

    // Growth sell price traits (宴 / 海沫): advance next-round sell price up to cap.
    if (eff === "SERVER_SELF_SELL_PRICE_DELTA") {
      const delta = p.count || 0;
      const maxSale = BASE_SALE_PRICE + (p.max || 0);
      if (delta > 0 && unit.nextSalePrice < maxSale) {
        unit.nextSalePrice = Math.min(maxSale, unit.nextSalePrice + delta);
      }
      return;
    }

    // Positional trigger / copy traits (铃兰 / 塞雷娅) - NO recursive chaining!
    if (
      eff === "SERVER_TRIGGER_ANOTHER" ||
      eff === "SERVER_TRIGGER_FRONT_COUNT" ||
      eff === "SERVER_FRONT_SAME_EFFECT_PREP_FIN"
    ) {
      const matched = fieldUnits.filter(
        (other) => isAtFacingOffset(unit, other, 1) || (p.count === 2 && isAtFacingOffset(unit, other, 2))
      );
      for (const other of matched) {
        // Notice: even if `other` has traitDisabled, check `other`'s raw state traits? No, if disabled, skip.
        for (const copied of other.prepTraits) {
          if (eff === "SERVER_FRONT_SAME_EFFECT_PREP_FIN") {
            if (copied.trigger === "SERVER_PREP_FIN" && copied.effectType !== eff) {
              runPrepTrait(unit, copied, `${stageLabel}·复制(${other.displayName})`, donor);
            }
          } else if (copied.trigger === "SERVER_GAIN") {
            runAcquisition(other, copied, donor, 1, `${stageLabel}·触发获得(${other.displayName})`);
          }
        }
      }
      return;
    }

    // Positional direct bond add (空弦 / 帕拉斯 / 渡桥 / 青枳 / 旅骨)
    if (eff === "SERVER_ADD_BOND_POSITION" || eff === "SERVER_ADD_BOND_POSITION_COUNT_SELL_PRICE") {
      const offset = p.dir === "behind" ? -1 : 1;
      const adjacent = fieldUnits.find((other) => isAtFacingOffset(unit, other, offset));
      const targets = [unit, adjacent].filter(Boolean);
      const isSale = eff.endsWith("SELL_PRICE");
      for (const rec of targets) {
        const amount = isSale ? (rec.salePrice || 0) * (p.multi || 1) : (p.count || 0);
        if (amount <= 0) continue;
        const targetLabel = rec.uid === unit.uid ? "自身" : `对位 → ${rec.displayName}`;
        pushLedger({
          phase: "prep",
          stageLabel,
          actorUid: donor.uid,
          actorName: donor.displayName,
          actorQuality: donor.prepQuality === "elite" ? "精锐" : "普通",
          receiverUid: rec.uid,
          receiverName: rec.displayName,
          bonds: [...rec.bonds],
          requiresActive: true,
          uses: 1,
          per: amount,
          permanent: amount,
          temporary: 0,
          formulaText: isSale
            ? `${targetLabel}（售价 ${rec.salePrice} × ${p.multi || 1}）`
            : `${targetLabel} +${amount}`,
        });
      }
      return;
    }

    // Reserve / bench target (淬羽赫默)
    if (eff === "SERVER_ADD_BOND_IN_HAND") {
      const per = p.count ?? p.multi ?? p.layer ?? 0;
      for (const rec of benchUnits) {
        pushLedger({
          phase: "prep",
          stageLabel,
          actorUid: donor.uid,
          actorName: donor.displayName,
          actorQuality: donor.prepQuality === "elite" ? "精锐" : "普通",
          receiverUid: rec.uid,
          receiverName: rec.displayName,
          bonds: [...rec.bonds],
          requiresActive: true,
          uses: 1,
          per,
          permanent: per,
          temporary: 0,
          formulaText: `整备区 ${rec.displayName} +${per}`,
        });
      }
      return;
    }

    let ids = resolveTraitTargetBonds(trait, unit.bonds, "server");
    let per = p.count ?? p.multi ?? p.layer ?? p.multiplier ?? 0;
    let uses = 1;
    let cap = p.max ?? p.max_layer ?? null;

    if (eff === "SERVER_ADD_BOND_ACTIVATED_MOST_LAYER") {
      const ranked = GAME_DATA.bonds
        .filter((b) => bondViews[b.id]?.active && b.stackable)
        .sort((a, b) => {
          const sa = totals[a.id].initial + totals[a.id].prepPerm + totals[a.id].battlePerm;
          const sb = totals[b.id].initial + totals[b.id].prepPerm + totals[b.id].battlePerm;
          return sb - sa;
        });
      ids = ranked.length ? [ranked[0].id] : [];
    } else if (eff === "SERVER_ADD_BOND_BOARD_EQUIP_CHAR") {
      uses = fieldUnits.filter((u) => u.equipment.length > 0).length;
    } else if (eff === "SERVER_ADD_BOND_BOARD_SELL_PRICE") {
      uses = fieldUnits.reduce((sum, u) => sum + (u.salePrice || 0), 0);
    } else if (eff === "SERVER_ADD_REFRESH_CNT_MULTIPLIER_BOND_LAYER") {
      uses = globalEvents.refreshes || 0;
    } else if (eff === "SERVER_GAIN_BOND_LAYER_BY_REFRESH_CNT") {
      uses = (globalEvents.refreshes || 0) >= (p.refresh_cnt || 1) ? 1 : 0;
    } else if (eff === "SERVER_ADD_BOND_ROUND_COIN_COST") {
      uses = Math.floor((globalEvents.spent || 0) / (p.count || 1));
      per = p.layer || 0;
    } else if (eff === "SERVER_ADD_ACTIVATED_BOND_BY_ALIVE_CHAR") {
      uses = globalEvents.survivors;
      cap = p.max_count ?? null;
    } else if (p.add_method === "round_gain_char") {
      uses = globalEvents.obtained || 0;
    } else if (p.add_method === "hand_count") {
      uses = benchUnits.length;
    } else if (p.add_method === "same_bond_diff_lv") {
      uses = new Set(fieldUnits.filter((u) => u.bonds.has(ids[0])).map((u) => u.tier)).size;
    } else if (p.add_method === "same_row") {
      uses = unit.hasPos ? fieldUnits.filter((u) => u.hasPos && u.y === unit.y).length : 1;
    }

    const permanent = Math.min(cap ?? Infinity, uses * per);
    if (permanent <= 0) return;

    pushLedger({
      phase: "prep",
      stageLabel,
      actorUid: donor.uid,
      actorName: donor.displayName,
      actorQuality: donor.prepQuality === "elite" ? "精锐" : "普通",
      receiverUid: unit.uid,
      receiverName: unit.displayName,
      bonds: ids,
      requiresActive: true,
      uses,
      per,
      baseCap: cap,
      finalCap: cap,
      permanent,
      temporary: 0,
      formulaText:
        cap != null
          ? `${uses} × +${per}（上限 ${cap}）`
          : uses > 1
          ? `${uses} × +${per}`
          : `固定 +${permanent}`,
    });
  }

  if (globalEvents.includePrep) {
    // 3.1 Enter Prep (SERVER_PREP_START: 空弦, 铃兰, 青枳, 寒檀)
    for (const u of roster) {
      for (const t of u.prepTraits) {
        if (t.trigger === "SERVER_PREP_START") runPrepTrait(u, t, "进入休整");
      }
    }
    // 3.2 Acquisition (SERVER_GAIN)
    for (const u of roster) {
      for (const t of u.prepTraits) {
        if (t.trigger === "SERVER_GAIN") runAcquisition(u, t);
      }
    }
    // Strategy: 铃兰【御守之力】(band_gain) -> trigger target's SERVER_GAIN once
    if (strategy?.id === "band_gain" && strategyTargetUid) {
      const target = roster.find((u) => u.uid === strategyTargetUid);
      if (target) {
        for (const t of target.prepTraits) {
          if (t.trigger === "SERVER_GAIN") {
            runAcquisition(target, t, { uid: "strategy", displayName: "策略·御守之力", prepQuality: "elite" }, 1, "策略触发获得");
          }
        }
      }
    }
    // 3.3 Shop Refresh (SERVER_REFRESH_SHOP)
    for (const u of roster) {
      for (const t of u.prepTraits) {
        if (t.trigger === "SERVER_REFRESH_SHOP") runPrepTrait(u, t, "刷新商店");
      }
    }
    // 3.4 Prep End (SERVER_PREP_FIN: 帕拉斯, 慕斯, 夕, 塞雷娅, 夏栎, etc.)
    for (const u of roster) {
      for (const t of u.prepTraits) {
        if (t.trigger === "SERVER_PREP_FIN") runPrepTrait(u, t, "休整结束");
      }
      // Equipment: 卫戍推荐信 (prep_end_act_bond)
      if (u.zone === "board") {
        for (const eq of u.equipment) {
          for (const fx of eq.effects || []) {
            if (fx.key === "prep_end_act_bond" && fx.params?.count) {
              const cnt = fx.params.count;
              pushLedger({
                phase: "prep",
                stageLabel: "装备·休整结束",
                actorUid: u.uid,
                actorName: `${u.displayName}（${eq.name}）`,
                actorQuality: eq.quality === "advanced" ? "进阶" : "普通",
                receiverUid: u.uid,
                receiverName: u.displayName,
                bonds: [...u.bonds],
                requiresActive: true,
                uses: 1,
                per: cnt,
                permanent: cnt,
                temporary: 0,
                formulaText: `${eq.name} +${cnt}`,
              });
            }
          }
        }
      }
    }
    // Strategy: 苏苏洛【强制休整】(band_prepfin) -> target's SERVER_PREP_FIN triggers 1 extra time
    if (strategy?.id === "band_prepfin" && strategyTargetUid) {
      const target = roster.find((u) => u.uid === strategyTargetUid);
      if (target) {
        for (const t of target.prepTraits) {
          if (t.trigger === "SERVER_PREP_FIN") {
            runPrepTrait(target, t, "策略·强制休整");
          }
        }
      }
    }
    // Strategy: 但书【条文修正】(band_jenga) -> target's active bonds +9 (unlocked round >= 4)
    if (strategy?.id === "band_jenga" && strategyTargetUid && round >= 4) {
      const target = roster.find((u) => u.uid === strategyTargetUid);
      if (target) {
        pushLedger({
          phase: "prep",
          stageLabel: "策略·条文修正",
          actorUid: "strategy_jenga",
          actorName: "但书策略（条文修正）",
          actorQuality: "策略",
          receiverUid: target.uid,
          receiverName: target.displayName,
          bonds: [...target.bonds],
          requiresActive: true,
          uses: 1,
          per: 9,
          permanent: 9,
          temporary: 0,
          formulaText: `指定 ${target.displayName} 所属已激活盟约 +9`,
        });
      }
    }
    // Strategy: 三船光平【东之极道】(band_sell) -> sell target to add target.tier to ALL active bonds
    if (strategy?.id === "band_sell" && strategyTargetUid) {
      const target = roster.find((u) => u.uid === strategyTargetUid);
      if (target) {
        const allActiveBondIds = GAME_DATA.bonds.filter((b) => bondViews[b.id]?.active && b.stackable).map((b) => b.id);
        pushLedger({
          phase: "prep",
          stageLabel: "策略·东之极道",
          actorUid: "strategy_sell",
          actorName: "三船光平策略",
          actorQuality: "策略",
          receiverUid: target.uid,
          receiverName: target.displayName,
          bonds: allActiveBondIds,
          requiresActive: true,
          uses: 1,
          per: target.tier,
          permanent: target.tier,
          temporary: 0,
          formulaText: `出售 ${target.tier} 阶 ${target.displayName}，全已激活盟约 +${target.tier}`,
        });
      }
    }

    const support = bondViews.deputShip;
    const supportEffect = support.effects.find((effect) => effect.key === "bond_activated_add_layer").params;
    if (support.active && support.distinctCount >= support.minimum) {
      const gain = support.phaseCount >= supportEffect.count ? supportEffect.more_layer : supportEffect.layer;
      pushLedger({
        phase: "prep",
        stageLabel: "盟约·休整结束",
        actorUid: support.id,
        actorName: support.name,
        actorQuality: "盟约",
        bonds: GAME_DATA.bonds.filter((bond) => bondViews[bond.id].active && bond.stackable).map((bond) => bond.id),
        uses: 1,
        per: gain,
        permanent: gain,
        temporary: 0,
        formulaText: `助力 ${support.phaseCount} 人，所有已激活盟约 +${gain}`,
      });
    }
  }

  // =========================================================================
  // 4. Battle phase settlement
  // =========================================================================
  // 4.1 Collect Cap Modifiers (* and +), Warfarin Grants, and Amiya Extra Boosters for each field unit
  const unitBuffs = new Map(
    fieldUnits.map((u) => [
      u.uid,
      {
        multMods: [], // { sourceUid, sourceName, qualityLabel, factor, family }
        addMods: [], // { sourceUid, sourceName, qualityLabel, add, family }
        grants: [], // { donor, effectTrait }
        extras: [], // { donor, effectTrait, extraCnt }
      },
    ])
  );

  for (const giver of fieldUnits) {
    for (const trait of giver.battleTraits) {
      const kind = classifyTrait(trait);
      if (!["cap", "grant", "extra"].includes(kind)) continue;
      if (trait.params?.check_bond_id) continue; // Global conditional grant like 荒芜拉普兰德 handled below

      const p = trait.params || {};
      let recipients = [];
      if (kind === "cap") {
        const filterBonds = splitIds(p.filter_bond_ids);
        const sharesRequiredBond = (rec) =>
          [...rec.bonds].some((bid) => (p.filter_bond_by_self ? giver.bonds.has(bid) : filterBonds.includes(bid)));

        if (p.use_global_range) {
          // 薇薇安娜: 场上其他与自身拥有相同盟约的干员 (includes isomorphism bonds!)
          recipients = fieldUnits.filter((rec) => rec.uid !== giver.uid && sharesRequiredBond(rec));
        } else if (p.range_id === "1-1") {
          // 凛御银灰: 自身及身前一格【谢拉格】【灵巧】干员
          recipients = fieldUnits.filter(
            (rec) => (rec.uid === giver.uid || isAtFacingOffset(giver, rec, 1)) && sharesRequiredBond(rec)
          );
        } else if (p.range_id === "x-4") {
          // Mon3tr: 周围八格，包含斜邻，不含自身
          recipients = fieldUnits.filter((rec) => isInSurrounding8(giver, rec));
        }
      } else {
        // 华法琳 (grant) & 阿米娅 (extra): 身前一格干员
        recipients = fieldUnits.filter((rec) => isAtFacingOffset(giver, rec, 1));
      }

      for (const rec of recipients) {
        const bucket = unitBuffs.get(rec.uid);
        const effTrait = trait.recipientTrait || trait;
        if (kind === "cap") {
          const family = p.filter_bond_ids || p.range_id || "shared_bond";
          if (p.max_factor) {
            if (!rules.stackCapBoosts) {
              const idx = bucket.multMods.findIndex((m) => m.family === family);
              if (idx >= 0) {
                if (p.max_factor > bucket.multMods[idx].factor) {
                  bucket.multMods[idx] = {
                    sourceUid: giver.uid,
                    sourceName: giver.displayName,
                    qualityLabel: giver.qualityLabel,
                    factor: p.max_factor,
                    family,
                  };
                }
              } else {
                bucket.multMods.push({
                  sourceUid: giver.uid,
                  sourceName: giver.displayName,
                  qualityLabel: giver.qualityLabel,
                  factor: p.max_factor,
                  family,
                });
              }
            } else {
              bucket.multMods.push({
                sourceUid: giver.uid,
                sourceName: giver.displayName,
                qualityLabel: giver.qualityLabel,
                factor: p.max_factor,
                family,
              });
            }
          }
          if (p.max_add) {
            if (!rules.stackCapBoosts) {
              const idx = bucket.addMods.findIndex((m) => m.family === family);
              if (idx >= 0) {
                if (p.max_add > bucket.addMods[idx].add) {
                  bucket.addMods[idx] = {
                    sourceUid: giver.uid,
                    sourceName: giver.displayName,
                    qualityLabel: giver.qualityLabel,
                    add: p.max_add,
                    family,
                  };
                }
              } else {
                bucket.addMods.push({
                  sourceUid: giver.uid,
                  sourceName: giver.displayName,
                  qualityLabel: giver.qualityLabel,
                  add: p.max_add,
                  family,
                });
              }
            } else {
              bucket.addMods.push({
                sourceUid: giver.uid,
                sourceName: giver.displayName,
                qualityLabel: giver.qualityLabel,
                add: p.max_add,
                family,
              });
            }
          }
        } else if (kind === "grant") {
          bucket.grants.push({
            donor: giver,
            effectTrait: effTrait,
            per: effTrait.params?.bond_add_count || 0,
          });
        } else if (kind === "extra") {
          bucket.extras.push({
            donor: giver,
            effectTrait: effTrait,
            extraCnt: effTrait.params?.extra_cnt || 0,
          });
        }
      }
    }
  }

  // Strategy: 坚雷【正直教官】(band_limit) -> selected unit gets +round additive cap boost!
  if (strategy?.id === "band_limit" && strategyTargetUid && unitBuffs.has(strategyTargetUid)) {
    unitBuffs.get(strategyTargetUid).addMods.push({
      sourceUid: "strategy_limit",
      sourceName: `坚雷策略(R${round})`,
      qualityLabel: "策略",
      add: round,
      family: "strategy_limit",
    });
  }

  // Handle duplicate Warfarin grants on the same target based on rule switch
  for (const bucket of unitBuffs.values()) {
    if (bucket.grants.length > 1) {
      if (rules.duplicateGrantRule === "highest_only") {
        bucket.grants.sort((a, b) => b.per - a.per);
        bucket.grants = [bucket.grants[0]];
      } else if (rules.duplicateGrantRule === "by_tier") {
        // Same-tier Warfarins share one trait & cap pool, doubling per-cast stacks and counting as one Amiya trigger;
        // different-tier Warfarins (initial + elite) have distinct trait IDs and remain separate traits.
        const grouped = new Map();
        for (const g of bucket.grants) {
          const key = g.effectTrait.id;
          if (!grouped.has(key)) grouped.set(key, []);
          grouped.get(key).push(g);
        }
        bucket.grants = [...grouped.values()].map((group) => {
          if (group.length === 1) return group[0];
          const first = group[0];
          const totalPer = group.reduce((sum, g) => sum + g.per, 0);
          return {
            donor: {
              ...first.donor,
              displayName: group.map((g) => g.donor.displayName).join(" + "),
            },
            effectTrait: {
              ...first.effectTrait,
              params: {
                ...(first.effectTrait.params || {}),
                bond_add_count: totalPer,
              },
            },
            per: totalPer,
          };
        });
      }
    }
    if (bucket.extras.length > 1 && !rules.stackCapBoosts) {
      bucket.extras.sort((a, b) => b.extraCnt - a.extraCnt);
      bucket.extras = [bucket.extras[0]];
    }
  }

  // 4.2 Helper to compute final cap for a trait on `carrierUnit`
  function computeCapForTrait(carrierUnit, baseCap) {
    if (baseCap == null) {
      return { baseCap: null, finalCap: null, multSum: 0, addSum: 0, multMods: [], addMods: [], roundedMult: null, roundedUp: false };
    }
    const bucket = unitBuffs.get(carrierUnit.uid) || { multMods: [], addMods: [] };
    const multSum = bucket.multMods.reduce((s, m) => s + m.factor, 0);
    const addSum = bucket.addMods.reduce((s, m) => s + m.add, 0);

    const addFirst = rules.capOrder === "add_first";
    const scaled = (baseCap + (addFirst ? addSum : 0)) * (1 + multSum);
    const roundedMult = applyRounding(scaled, rules.rounding);
    const finalCap = roundedMult + (addFirst ? 0 : addSum);

    return {
      baseCap,
      finalCap,
      multSum,
      addSum,
      multMods: bucket.multMods,
      addMods: bucket.addMods,
      roundedMult,
      roundedUp: roundedMult - scaled > 1e-9,
    };
  }

  function formatCapFormula(capInfo, effTriggers, per, gain) {
    if (capInfo.baseCap == null) {
      return `触发 ${effTriggers} 次 × +${per}`;
    }
    const multPctList = capInfo.multMods.length
      ? capInfo.multMods.map((m) => `${Math.round(m.factor * 100)}%`).join(" + ")
      : "0%";
    const addList = capInfo.addMods.map((m) => ` + ${m.add}`).join("");
    const tailRem = gain === capInfo.finalCap && per > 0 ? capInfo.finalCap % per : 0;
    const tailStr = tailRem > 0 ? `，第 ${effTriggers} 次末笔 +${tailRem}` : "";
    const roundVerb = rules.rounding === "ceil" ? "向上取整" : rules.rounding === "floor" ? "向下取整" : "四舍五入";

    if (capInfo.multSum === 0 && capInfo.addSum === 0) {
      return `上限 ${capInfo.finalCap}${tailStr}（每次 +${per}，触发 ${effTriggers} 次）`;
    }
    return `上限 ${capInfo.finalCap}${tailStr} (${capInfo.baseCap} × (1 + ${multPctList})，${roundVerb} ${capInfo.roundedMult}${addList})`;
  }

  // 4.3 Collect all battle trait jobs
  const globalConditionalGrants = [];
  for (const giver of fieldUnits) {
    for (const trait of giver.battleTraits) {
      if (classifyTrait(trait) === "grant" && trait.params?.check_bond_id && trait.recipientTrait) {
        globalConditionalGrants.push({ giver, checkBond: trait.params.check_bond_id, effectTrait: trait.recipientTrait });
      }
    }
  }

  const battleJobs = [];
  for (const u of fieldUnits) {
    // Own battle traits (e.g. 霍尔海雅, 佩佩's 2 sub-traits, 锏, 云迹, 余, etc.)
    for (const trait of u.battleTraits) {
      if (classifyTrait(trait) === "battle") {
        battleJobs.push({ carrier: u, donor: u, trait, jobKind: "self_battle" });
      }
    }
    // Warfarin granted traits
    const bucket = unitBuffs.get(u.uid);
    for (const g of bucket.grants) {
      battleJobs.push({ carrier: u, donor: g.donor, trait: g.effectTrait, jobKind: "warfarin_grant" });
    }
    // Global conditional grants (e.g. 精锐荒芜拉普兰德 granting kill trait to all Siracusa units)
    for (const cg of globalConditionalGrants) {
      if (u.bonds.has(cg.checkBond)) {
        battleJobs.push({ carrier: u, donor: cg.giver, trait: cg.effectTrait, jobKind: "global_grant" });
      }
    }
    // Equipment battle traits (e.g. 多功能补剂 temp_stack_count_add)
    for (const eq of u.equipment) {
      for (const fx of eq.effects || []) {
        const fp = fx.params || {};
        if (fp.temp_stack_count_add) {
          battleJobs.push({
            carrier: u,
            donor: u,
            jobKind: "equip_battle",
            equipName: eq.name,
            trait: {
              id: eq.id,
              text: eq.description,
              params: {
                ...fp,
                bond_add_as_tmp: 1,
                bond_add_count: fp.temp_stack_count_add,
                max_add_count_per_battle: fp.temp_stack_count_max,
              },
            },
          });
        }
      }
    }
  }

  // Track Amiya extra contributions grouped per (Amiya copy, carrier, targetBonds) for clean display
  // while preserving exact per-trait trigger counts
  function executeBattleJob(job, forcedEventCount = null) {
    const { carrier, donor, trait, jobKind } = job;
    const p = trait.params || {};
    const eventKey = getBattleEventKey(p);
    const every = p.kill_count ?? p.check_cnt ?? 1;
    const per = p.bond_add_count ?? p.temp_stack_count_add ?? 0;
    const isTemp = Boolean(p.bond_add_as_tmp);
    const baseCap = p.max_add_count_per_battle ?? null;

    // 佩佩's second trait uses her own cap and 阿米娅 bonuses but adds to the bonds of the unit behind her.
    let bondOwner = carrier;
    let targetBonds = [];
    if (p.bond_type === "bond_allinrange") {
      const behindUnit = fieldUnits.find((other) => isAtFacingOffset(carrier, other, -1));
      if (!behindUnit) return;
      bondOwner = behindUnit;
      targetBonds = [...behindUnit.bonds];
    } else if (p.bond_id) {
      targetBonds = splitIds(p.bond_id);
    } else {
      targetBonds = [...carrier.bonds];
    }

    const capInfo = computeCapForTrait(carrier, baseCap);
    // The reference replay permits Warfarin's partial grant when the percentage cap rounds up.
    const wholeWarfarinProcs = jobKind === "warfarin_grant" &&
      rules.warfarinLastProc === "rounded" && !capInfo.roundedUp && capInfo.finalCap != null && per > 0;
    const usableCap = wholeWarfarinProcs ? Math.floor(capInfo.finalCap / per) * per : capInfo.finalCap;
    const reqTriggers =
      usableCap != null && per > 0 && eventKey !== "start" ? Math.ceil(usableCap / per) : null;
    const reqRawEvents = reqTriggers != null ? reqTriggers * every : null;

    const rawCount = forcedEventCount != null ? forcedEventCount : getUnitEventCount(carrier, eventKey, reqRawEvents);
    const attemptedTriggers = eventKey === "start" ? 1 : Math.floor(rawCount / every);
    const gain = Math.min(usableCap ?? Infinity, attemptedTriggers * per);
    const effTriggers =
      per > 0 ? Math.min(attemptedTriggers, Math.ceil(gain / per)) : attemptedTriggers > 0 && gain > 0 ? 1 : 0;

    if (gain <= 0 && attemptedTriggers <= 0) return;

    const stageLabel =
      jobKind === "warfarin_grant"
        ? "转授叠层"
        : jobKind === "global_grant"
        ? "光环叠层"
        : jobKind === "equip_battle"
        ? `装备·${job.equipName}`
        : bondOwner.uid !== carrier.uid
        ? `传导叠层 → ${bondOwner.displayName}`
        : `${EVENT_LABELS[eventKey] || "战斗"}叠层`;

    pushLedger({
      phase: "battle",
      stageLabel,
      actorUid: donor.uid,
      actorName: donor.displayName,
      actorQuality: donor.qualityLabel,
      carrierUid: carrier.uid,
      carrierName: carrier.displayName,
      receiverUid: bondOwner.uid,
      receiverName: bondOwner.displayName,
      bonds: targetBonds,
      requiresActive: true,
      eventKey,
      uses: effTriggers,
      reqTriggers,
      reqRawEvents,
      per,
      baseCap: capInfo.baseCap,
      finalCap: capInfo.finalCap,
      capInfo,
      permanent: isTemp ? 0 : gain,
      temporary: isTemp ? gain : 0,
      formulaText: formatCapFormula(capInfo, effTriggers, per, gain) +
        (usableCap !== capInfo.finalCap ? `，整笔可叠 ${usableCap} 层` : ""),
    });

    // Amiya (医疗) Extra Layers: checks `carrier`'s facing Amiyas!
    // Only triggers if targetBonds has at least one active stackable bond!
    const hasActiveBond = targetBonds.some((bid) => bondViews[bid]?.active && bondViews[bid]?.stackable);
    const amiyaTriggers = rules.amiyaAfterCap ? attemptedTriggers : effTriggers;
    const carrierExtras = unitBuffs.get(carrier.uid)?.extras || [];
    if (hasActiveBond && amiyaTriggers > 0 && carrierExtras.length > 0) {
      for (const ex of carrierExtras) {
        const bonus = amiyaTriggers * ex.extraCnt;
        const viaNote =
          jobKind === "warfarin_grant"
            ? `${donor.displayName}转授 → ${carrier.displayName}`
            : bondOwner.uid !== carrier.uid
            ? `${carrier.displayName} → ${bondOwner.displayName}`
            : `${carrier.displayName}自身特质`;
        pushLedger({
          phase: "battle",
          stageLabel: "额外叠层",
          isAmiyaExtra: true,
          actorUid: ex.donor.uid,
          actorName: ex.donor.displayName,
          actorQuality: ex.donor.qualityLabel,
          carrierUid: carrier.uid,
          carrierName: carrier.displayName,
          receiverUid: bondOwner.uid,
          receiverName: bondOwner.displayName,
          bonds: targetBonds,
          requiresActive: true,
          eventKey,
          uses: amiyaTriggers,
          per: ex.extraCnt,
          permanent: isTemp ? 0 : bonus,
          temporary: isTemp ? bonus : 0,
          formulaText: `随「${viaNote}」有效触发 ${amiyaTriggers} 次 × +${ex.extraCnt}（不受特质上限影响）`,
        });
      }
    }

    // 耀骑士临光 switch summon from bench
    if (p.switch_bond_id && donor.uid === carrier.uid && rawCount > 0) {
      const reqSwitchBonds = splitIds(p.switch_bond_id);
      const summoned = [...benchUnits].reverse().find((bu) => reqSwitchBonds.every((bid) => bu.bonds.has(bid)));
      if (summoned) {
        const subGain = Math.min(baseCap ?? Infinity, per);
        pushLedger({
          phase: "battle",
          stageLabel: "召援叠层",
          actorUid: donor.uid,
          actorName: donor.displayName,
          actorQuality: donor.qualityLabel,
          receiverUid: summoned.uid,
          receiverName: summoned.displayName,
          bonds: [...summoned.bonds],
          requiresActive: true,
          uses: 1,
          per,
          baseCap,
          finalCap: baseCap,
          permanent: subGain,
          temporary: 0,
          formulaText: `召援整备区 ${summoned.displayName} 上场 +${subGain}`,
        });
      }
    }
  }

  for (const job of battleJobs) {
    executeBattleJob(job);
  }

  // 4.4 Ursus Covenant inherent kill temporary stacking + 塔露拉 modifier
  const ursusView = bondViews.ursusShip;
  if (ursusView?.active) {
    let bestUrsusMod = null;
    for (const u of fieldUnits) {
      for (const t of u.battleTraits) {
        if (classifyTrait(t) === "ursus") {
          if (!bestUrsusMod || (t.params?.ex_bond_cnt || 0) > (bestUrsusMod.trait.params?.ex_bond_cnt || 0)) {
            bestUrsusMod = { unit: u, trait: t };
          }
        }
      }
    }
    const up = ursusView.effects?.[0]?.params || {};
    const powered = ursusView.phaseCount >= (up.power_bond_char_cnt || 6);
    const baseUrsusPer = powered ? (up["temp_bond_stack_cnt[power]"] || 4) : (up.temp_bond_stack_cnt || 2);
    const extraUrsusPer = bestUrsusMod
      ? bestUrsusMod.trait.params?.[powered ? "ex_bond_cnt[power]" : "ex_bond_cnt"] || 0
      : 0;

    for (const u of fieldUnits.filter((x) => x.bonds.has("ursusShip"))) {
      const kills = getUnitEventCount(u, "kills");
      if (kills <= 0) continue;
      const tempGain = kills * (baseUrsusPer + extraUrsusPer);
      pushLedger({
        phase: "battle",
        stageLabel: "乌萨斯击倒(临时)",
        actorUid: u.uid,
        actorName: u.displayName,
        actorQuality: u.qualityLabel,
        receiverUid: u.uid,
        receiverName: u.displayName,
        bonds: ["ursusShip"],
        requiresActive: true,
        uses: kills,
        per: baseUrsusPer + extraUrsusPer,
        permanent: 0,
        temporary: tempGain,
        formulaText: `击倒 ${kills} 次 × +${baseUrsusPer + extraUrsusPer} 临时层${bestUrsusMod ? `（含${bestUrsusMod.unit.displayName}强化）` : ""}`,
      });
    }
  }

  // 阿戈尔的吞噬先按部署顺序标记，整场每个被标记目标只贡献一次层数。
  if (bondViews.egirShip.active) {
    const actors = fieldUnits.filter((u) => u.bonds.has("egirShip")).sort((a, b) => a.x - b.x || a.y - b.y);
    const actorUids = new Set(actors.map((unit) => unit.uid));
    const markSources = new Map(fieldUnits.map((unit) => [unit.uid, new Set()]));
    for (const actor of actors) {
      let front = fieldUnits.find((unit) => isAtFacingOffset(actor, unit, 1));
      while (front && front.uid !== actor.uid &&
        !markSources.get(front.uid).has(actor.uid) && !markSources.get(actor.uid).has(front.uid)) {
        const sources = markSources.get(front.uid);
        if (!sources.size) {
          pushLedger({
            phase: "battle",
            stageLabel: "盟约·吞噬",
            actorUid: actor.uid,
            actorName: actor.displayName,
            actorQuality: actor.qualityLabel,
            receiverUid: front.uid,
            receiverName: front.displayName,
            bonds: ["egirShip"],
            uses: 1,
            per: front.tier,
            permanent: front.tier,
            temporary: 0,
            formulaText: `吞噬 ${front.tier} 阶 ${front.displayName} +${front.tier}`,
          });
        }
        sources.add(actor.uid);
        if (!actorUids.has(front.uid)) break;
        const marked = front;
        front = fieldUnits.find((unit) => isAtFacingOffset(marked, unit, 1));
      }
    }
  }

  // 4.5 Battle Strategies: 华法琳【重点监护】(band_takecare) & 克莱门莎【崇高牺牲】(band_clementia)
  if (strategy?.id === "band_takecare" && fieldUnits.length > 0) {
    const per = 1 + (globalEvents.shopLevel >= 3 ? 1 : 0) + (globalEvents.shopLevel >= 5 ? 1 : 0);
    const byTier = new Map();
    for (const u of fieldUnits) {
      if (!byTier.has(u.tier)) byTier.set(u.tier, []);
      byTier.get(u.tier).push(u);
    }
    for (const [tier, group] of byTier.entries()) {
      // Pick the candidate in this tier that matches targetBond (or most active bonds) for upper-bound calculation
      const targetBondId = rawState.targetBond || "";
      const best = group.reduce((a, b) => {
        const scoreA = (a.bonds.has(targetBondId) ? 100 : 0) + [...a.bonds].filter((id) => bondViews[id]?.active).length;
        const scoreB = (b.bonds.has(targetBondId) ? 100 : 0) + [...b.bonds].filter((id) => bondViews[id]?.active).length;
        return scoreB > scoreA ? b : a;
      });
      pushLedger({
        phase: "battle",
        stageLabel: "策略·重点监护",
        actorUid: "strategy_takecare",
        actorName: "华法琳策略（重点监护）",
        actorQuality: "策略",
        receiverUid: best.uid,
        receiverName: best.displayName,
        bonds: [...best.bonds],
        requiresActive: true,
        uses: 1,
        per,
        permanent: per,
        temporary: 0,
        formulaText: `${tier} 阶命中 ${best.displayName} +${per}（调度中心 ${globalEvents.shopLevel} 级）`,
      });
    }
  }

  if (strategy?.id === "band_clementia" && bondViews.egirShip?.active) {
    for (const u of fieldUnits.filter((x) => x.bonds.has("egirShip"))) {
      const falls = getUnitEventCount(u, "falls");
      if (falls > 0) {
        const gain = falls * u.tier;
        pushLedger({
          phase: "battle",
          stageLabel: "策略·崇高牺牲",
          actorUid: "strategy_clementia",
          actorName: "克莱门莎策略",
          actorQuality: "策略",
          receiverUid: u.uid,
          receiverName: u.displayName,
          bonds: ["egirShip"],
          requiresActive: true,
          uses: falls,
          per: u.tier,
          permanent: gain,
          temporary: 0,
          formulaText: `${u.displayName}（${u.tier} 阶）倒地 ${falls} 次 × +${u.tier}`,
        });
      }
    }
  }

  // 4.6 Optional post-battle temporary-to-permanent conversion (折桠 etc.)
  if (globalEvents.includeNextPrepConvert) {
    for (const u of fieldUnits) {
      for (const t of u.prepTraits) {
        if (t.trigger === "SERVER_BATTLE_FIN" && t.effectType.startsWith("SERVER_CONVERT_TEMP")) {
          const p = t.params || {};
          const bondId = p.bond;
          if (!bondId || !totals[bondId]) continue;
          const mult = p.bond2 ? fieldUnits.filter((x) => x.bonds.has(p.bond2)).length : 1;
          const amount = Math.min(mult * (p.count || 0), totals[bondId].battleTemp);
          if (amount > 0) {
            pushLedger({
              phase: "convert",
              stageLabel: "战后临时转固定",
              actorUid: u.uid,
              actorName: u.displayName,
              actorQuality: u.qualityLabel,
              receiverUid: u.uid,
              receiverName: u.displayName,
              bonds: [bondId],
              requiresActive: false,
              uses: mult,
              per: p.count || 0,
              permanent: amount,
              temporary: -amount,
              formulaText: `转化 ${amount} 层临时层数为固定层数`,
            });
          }
        }
      }
    }
  }

  // =========================================================================
  // 5. SUMMARIZE PER-BOND RESULTS & AGGREGATED LEDGER FOR SELECTED BOND
  // =========================================================================
  const summaryByBond = {};
  for (const b of GAME_DATA.bonds) {
    const t = totals[b.id];
    const battleGain = t.battlePerm + t.battleTemp;
    const prepGain = t.prepPerm;
    const totalGain = battleGain + prepGain;
    const cumulative = t.initial + totalGain;
    summaryByBond[b.id] = {
      bondId: b.id,
      name: b.name,
      category: b.category,
      active: bondViews[b.id].active,
      activationCount: bondViews[b.id].activationCount,
      minimum: b.minimum,
      hasIsoContributor: bondViews[b.id].hasIsoContributor,
      initial: t.initial,
      battlePerm: t.battlePerm,
      battleTemp: t.battleTemp,
      battleGain,
      prepGain,
      totalGain,
      cumulative,
    };
  }

  // Compute minimum casts needed on this board to hit all skill-based caps
  let maxRequiredCasts = 0;
  for (const item of ledger) {
    if (item.eventKey === "casts" && item.appliedBonds.length > 0 && item.reqRawEvents != null) {
      maxRequiredCasts = Math.max(maxRequiredCasts, item.reqRawEvents);
    }
  }

  return {
    round,
    maxPopulation,
    boardCols,
    boardRows,
    strategy,
    strategyTargetUid,
    rules,
    globalEvents,
    units,
    fieldUnits,
    benchUnits,
    unitBuffs,
    bondViews,
    summaryByBond,
    ledger,
    maxRequiredCasts,
    warnings,
  };
}

/**
 * Group ledger items for a specific targetBond, merging multiple Amiya extra triggers
 * per Amiya copy if desired, or keeping exact per-source transparent breakdown.
 */
function getBondLedgerBreakdown(simResult, bondId, mergeAmiyaByCopy = true) {
  const relevant = simResult.ledger
    .filter((row) => row.appliedBonds.includes(bondId))
    .map((row) => {
      const capped = row.cappedGains?.[bondId];
      const { permanent = 0, temporary = 0 } = capped ?? row;
      return { ...row, permanent, temporary, totalGain: permanent + temporary, capped: Boolean(capped) };
    });

  const out = [];
  const amiyaMap = new Map();
  for (const row of relevant) {
    if (mergeAmiyaByCopy && row.isAmiyaExtra) {
      const key = `${row.actorUid}->${row.receiverUid}`;
      if (!amiyaMap.has(key)) {
        const clone = {
          ...row,
          subDetails: [`${row.uses}次`],
          totalUses: row.uses,
        };
        amiyaMap.set(key, clone);
        out.push(clone);
      } else {
        const cur = amiyaMap.get(key);
        cur.permanent += row.permanent || 0;
        cur.temporary += row.temporary || 0;
        cur.totalGain += row.totalGain;
        cur.capped ||= row.capped;
        cur.totalUses += row.uses;
        cur.subDetails.push(`${row.uses}次`);
        cur.formulaText = `共触发 ${cur.totalUses} 次（${cur.subDetails.join(" + ")}）× +${cur.per}，目标 ${row.receiverName}（不受特质上限影响）`;
      }
    } else {
      out.push(row);
    }
  }
  for (const row of out) {
    if (row.capped) row.formulaText += `，盟约上限 ${MAX_COVENANT_STACKS} 层，实际 +${row.totalGain}`;
  }
  return out;
}

/**
 * Multi-round projection (for the per-round stacked bar chart)
 */
function simulateTimeline(rawState, fromRound = null, toRound = null) {
  const curRound = clampInteger(rawState.round, 1, MAX_ROUND, 14);
  const start = clampInteger(fromRound, 1, MAX_ROUND, curRound);
  const end = clampInteger(toRound, 1, MAX_ROUND, MAX_ROUND);
  const targetBond = rawState.targetBond || "skillfulShip";

  let initialStacks = rawState.initialStacks;
  let units = rawState.units;
  const points = [];
  for (let r = start; r <= end; r++) {
    const res = simulateRound({ ...rawState, round: r, initialStacks, units });
    const s = res.summaryByBond[targetBond] || { initial: 0, battleGain: 0, prepGain: 0, totalGain: 0, cumulative: 0 };
    points.push({
      round: r,
      isCurrent: r === curRound,
      initial: s.initial,
      battleGain: s.battleGain,
      prepGain: s.prepGain,
      totalGain: s.totalGain,
      cumulative: s.cumulative,
    });
    // Temporary stacks expire between battles. Every covenant carries its own permanent stacks.
    initialStacks = Object.fromEntries(GAME_DATA.bonds.filter((bond) => bond.stackable).map(({ id }) => {
      const { initial, battlePerm, prepGain } = res.summaryByBond[id];
      return [id, initial + battlePerm + prepGain];
    }));
    // Carry growth sell prices (e.g. 宴 / 海沫) forward to subsequent rounds.
    const simUnitByUid = new Map(res.units.map((u) => [u.uid, u]));
    units = (units || []).map((u) => {
      const simUnit = simUnitByUid.get(u.uid);
      if (simUnit && simUnit.nextSalePrice !== simUnit.salePrice) {
        return { ...u, salePrice: simUnit.nextSalePrice };
      }
      return u;
    });
  }
  return points;
}


// --- src/optimizer.mjs ---
const MAX_ROSTER_EXTRA_UNITS = 4;

const DIR_KEYS = Object.keys(DIRECTIONS); // ["up", "down", "left", "right"]

function activeStackGain(sim) {
  return Object.values(sim.summaryByBond).reduce((sum, bond) =>
    sum + (bond.active && sim.bondViews[bond.bondId].stackable ? bond.totalGain : 0), 0);
}

function unitNeedsFacing(unit) {
  for (const t of [...unit.prepTraits, ...unit.battleTraits]) {
    const kind = classifyTrait(t);
    const p = t.params || {};
    const eff = t.effectType || "";
    if (kind === "grant" && !p.check_bond_id) return true; // 华法琳
    if (kind === "extra") return true; // 阿米娅
    if (kind === "cap" && p.range_id === "1-1") return true; // 凛御银灰
    if (p.bond_type === "bond_allinrange") return true; // 佩佩 (behind)
    if (
      eff === "SERVER_ADD_BOND_POSITION" ||
      eff === "SERVER_ADD_BOND_POSITION_COUNT_SELL_PRICE" ||
      eff === "SERVER_TRIGGER_ANOTHER" ||
      eff === "SERVER_TRIGGER_FRONT_COUNT" ||
      eff === "SERVER_FRONT_SAME_EFFECT_PREP_FIN"
    ) {
      return true;
    }
  }
  return false;
}

function cloneOptimizerState(st) {
  return {
    ...st,
    units: st.units.map((u) => ({
      ...u,
      equipment: [...(u.equipment || [])],
      customEvents: { ...(u.customEvents || {}) },
    })),
  };
}

function buildValidCells(cols, rows, disabledSet) {
  const validCells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (!disabledSet.has(`${x},${y}`)) {
        // Compute neighbor centrality score so core units prefer central high-degree cells
        let ortho = 0;
        let diag = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !disabledSet.has(`${nx},${ny}`)) {
              if (Math.abs(dx) + Math.abs(dy) === 1) ortho++;
              else diag++;
            }
          }
        }
        validCells.push({ x, y, ortho, diag, degree: ortho * 3 + diag });
      }
    }
  }
  return validCells;
}

function computeUnitPriorityScore(rawUnit, simUnit, targetBond) {
  let prio = 0;
  if (simUnit?.bonds.has(targetBond)) prio += 20;
  if (simUnit?.battleTraits.some((t) => classifyTrait(t) === "battle")) prio += 30;
  if (simUnit?.prepTraits.length) prio += 10;
  if ((simUnit?.salePrice || 1) > 1) prio += 8;
  // Directional supports want orthogonal neighbors of center; M3 wants diagonal; VVAN / fillers can stand anywhere!
  if (simUnit && unitNeedsFacing(simUnit)) prio += 15;
  if (simUnit?.opName === "Mon3tr") prio += 12;
  if (simUnit?.opName === "薇薇安娜" || rawUnit.traitDisabled) prio -= 25;
  return prio;
}

function buildScoringHelpers(rawState, options = {}) {
  const targetBond = rawState.targetBond || "skillfulShip";
  const totalMode = options.scoreMode === "total";
  const targetGain = (sim) => sim.summaryByBond[targetBond]?.totalGain || 0;
  const objectiveGain = totalMode ? activeStackGain : targetGain;
  // Each bond is capped at 999. The secondary score cannot outweigh one primary layer.
  const scoreSimulation = (sim) => {
    const target = targetGain(sim);
    const total = activeStackGain(sim);
    return totalMode ? total * 10000000 + target * 100 : target * 10000000 + total * 100;
  };
  return { targetBond, totalMode, objectiveGain, scoreSimulation };
}

function isPlacedOnValidCell(u, cols, rows, disabledSet) {
  return (
    u.zone !== "bench" &&
    Number.isInteger(u.x) &&
    Number.isInteger(u.y) &&
    u.x >= 0 &&
    u.x < cols &&
    u.y >= 0 &&
    u.y < rows &&
    !disabledSet.has(`${u.x},${u.y}`)
  );
}

function bestFacingForUnit(state, idx, scoreSimulation) {
  let bestDir = null;
  let bestScore = -1;
  if (idx < 0 || idx >= state.units.length) return null;
  const origDir = state.units[idx].facing || "right";

  for (const dir of DIR_KEYS) {
    state.units[idx].facing = dir;
    const sim = simulateRound(state);
    const sc = scoreSimulation(sim) + (dir === origDir ? 1 : 0);
    if (sc > bestScore) {
      bestScore = sc;
      bestDir = dir;
    }
  }
  state.units[idx].facing = bestDir || origDir;
  return bestScore;
}

function polishActiveState(workState, activeIndices, directionalUids, strategyNeedsTarget, strategyTargetUids, scoreSimulation) {
  for (const idx of activeIndices) {
    const u = workState.units[idx];
    if (u.zone === "bench" || u.x == null || u.y == null) continue;
    if (directionalUids.has(u.uid)) {
      bestFacingForUnit(workState, idx, scoreSimulation);
    }
  }
  if (strategyNeedsTarget && strategyTargetUids.length > 0) {
    let bestTarget = workState.strategyTargetUid;
    let localBest = -1;
    for (const tUid of strategyTargetUids) {
      workState.strategyTargetUid = tUid;
      const sc = scoreSimulation(simulateRound(workState));
      if (sc > localBest) {
        localBest = sc;
        bestTarget = tUid;
      }
    }
    workState.strategyTargetUid = bestTarget;
    return localBest;
  }
  return scoreSimulation(simulateRound(workState));
}

/**
 * Automatically optimize board coordinates (x, y), unit facings (up/down/left/right),
 * and targeted strategy recipient (`strategyTargetUid`) on an M×N grid with disabledCells.
 * When `options.placedOnly` is true, only units currently placed on valid board cells are moved.
 */
function optimizeBoardLayout(rawState, options = {}) {
  const { targetBond, objectiveGain, scoreSimulation } = buildScoringHelpers(rawState, options);
  const baseSim = simulateRound(rawState);
  const cols = baseSim.boardCols;
  const rows = baseSim.boardRows;
  const disabledSet = new Set(getBattlefieldMap(rawState.mapId)?.disabledCells ?? rawState.disabledCells ?? []);
  const validCells = buildValidCells(cols, rows, disabledSet);

  const beforeGain = objectiveGain(baseSim);
  const beforeScore = scoreSimulation(baseSim);
  const placedOnly = Boolean(options.placedOnly);

  const boardIndices = [];
  rawState.units.forEach((u, idx) => {
    if (placedOnly) {
      if (isPlacedOnValidCell(u, cols, rows, disabledSet)) boardIndices.push(idx);
    } else if (u.zone !== "bench") {
      boardIndices.push(idx);
    }
  });

  if (boardIndices.length === 0 || validCells.length === 0) {
    return {
      improved: false,
      beforeGain,
      afterGain: beforeGain,
      delta: 0,
      state: rawState,
      sim: baseSim,
    };
  }

  let bestState = cloneOptimizerState(rawState);
  let bestScore = beforeScore;

  const activeUidSet = new Set(boardIndices.map((idx) => rawState.units[idx].uid));
  const simUnitByUid = new Map(baseSim.units.map((u) => [u.uid, u]));

  // Identify which active board units actually care about facing
  const directionalUids = new Set(
    baseSim.units
      .filter((unit) => activeUidSet.has(unit.uid) && unitNeedsFacing(unit))
      .map((unit) => unit.uid)
  );

  const strategyNeedsTarget = Boolean(baseSim.strategy?.stackMeta?.needsTarget);
  const strategyIncludesBench = baseSim.strategy?.id === "band_gain";
  const hasSpatialScoring = boardIndices.length > validCells.length || directionalUids.size > 0
    || baseSim.strategy?.id === "band_clementia"
    || baseSim.units.some((unit) => activeUidSet.has(unit.uid) && [...unit.prepTraits, ...unit.battleTraits].some((trait) =>
      (classifyTrait(trait) === "cap" && trait.params?.range_id === "x-4")
      || trait.params?.add_method === "same_row"));
  if (baseSim.strategy?.id === "band_clementia") {
    for (const uid of activeUidSet) directionalUids.add(uid);
  }

  const getCandidateTargetUids = (workState) => {
    const uids = [];
    for (const idx of boardIndices) {
      const u = workState.units[idx];
      if (u.zone !== "bench" && u.x != null && u.y != null) uids.push(u.uid);
    }
    if (strategyIncludesBench) {
      for (const u of workState.units) {
        if (u.zone === "bench") uids.push(u.uid);
      }
    }
    return uids;
  };

  // Local polish: optimize all placed directional units' facings + strategyTargetUid
  function polishFacingsAndStrategy(workState) {
    return polishActiveState(
      workState,
      boardIndices,
      directionalUids,
      strategyNeedsTarget,
      strategyNeedsTarget ? getCandidateTargetUids(workState) : [],
      scoreSimulation
    );
  }

  // First try polishing current placement's facings & strategy target without moving tiles
  {
    const polished = cloneOptimizerState(rawState);
    // Ensure any unplaced board units (up to validCells.length, when !placedOnly) get a valid cell
    const used = new Set();
    for (const idx of boardIndices) {
      const u = polished.units[idx];
      const key = `${u.x},${u.y}`;
      if (isPlacedOnValidCell(u, cols, rows, disabledSet) && !used.has(key)) {
        used.add(key);
      } else {
        u.x = null;
        u.y = null;
      }
    }
    for (const idx of boardIndices) {
      const u = polished.units[idx];
      if (u.x == null) {
        const free = validCells.find((c) => !used.has(`${c.x},${c.y}`));
        if (free) {
          u.x = free.x;
          u.y = free.y;
          used.add(`${free.x},${free.y}`);
        }
      }
    }
    const sc = polishFacingsAndStrategy(polished);
    if (sc > bestScore) {
      bestScore = sc;
      bestState = cloneOptimizerState(polished);
    }
  }

  // Build constructive seed + multi-start hill climbing over cell assignments
  // Categorize board units by heuristic priority for central cells
  const sortedCells = [...validCells].sort((a, b) => b.degree - a.degree);
  const unitPriority = boardIndices.map((idx) => {
    const u = rawState.units[idx];
    const simU = simUnitByUid.get(u.uid);
    return { idx, prio: computeUnitPriorityScore(u, simU, targetBond) };
  });
  unitPriority.sort((a, b) => b.prio - a.prio);

  // Deterministic seed 1: place highest-priority units on highest-degree cells
  const seeds = [];
  {
    const seeded = cloneOptimizerState(bestState);
    unitPriority.forEach((item, rank) => {
      const cell = sortedCells[rank] || null;
      seeded.units[item.idx].x = cell ? cell.x : null;
      seeded.units[item.idx].y = cell ? cell.y : null;
    });
    seeds.push(seeded);
  }
  // Seed 2: start from current bestState
  seeds.push(cloneOptimizerState(bestState));

  // Deterministic pseudo-RNG for reproducible fast search
  let rngState = 20261207;
  const nextRand = () => {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  };

  // Add randomized perturbations around central cells
  const randomStarts = hasSpatialScoring ? options.randomStarts ?? 3 : 0;
  const searchSteps = hasSpatialScoring ? options.searchSteps ?? 36 : 0;
  for (let r = 0; r < randomStarts; r++) {
    const s = cloneOptimizerState(seeds[0]);
    const pool = [...validCells];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    unitPriority.forEach((item, rank) => {
      const cell = pool[rank] || null;
      s.units[item.idx].x = cell ? cell.x : null;
      s.units[item.idx].y = cell ? cell.y : null;
    });
    seeds.push(s);
  }

  for (const startSeed of seeds) {
    let cur = cloneOptimizerState(startSeed);
    let curScore = polishFacingsAndStrategy(cur);
    if (curScore > bestScore) {
      bestScore = curScore;
      bestState = cloneOptimizerState(cur);
    }

    // Hill-climb with swap(unitA, unitB) and move(unitA, emptyCell)
    for (let step = 0; step < searchSteps; step++) {
      const candidate = cloneOptimizerState(cur);
      const roll = nextRand();

      if (roll < 0.6 && boardIndices.length >= 2) {
        // Swap positions of two board units (can also swap an on-grid unit with an off-grid board unit if squad > grid size!)
        const a = boardIndices[Math.floor(nextRand() * boardIndices.length)];
        let b = boardIndices[Math.floor(nextRand() * boardIndices.length)];
        if (a === b) b = boardIndices[(boardIndices.indexOf(a) + 1) % boardIndices.length];
        const tx = candidate.units[a].x;
        const ty = candidate.units[a].y;
        candidate.units[a].x = candidate.units[b].x;
        candidate.units[a].y = candidate.units[b].y;
        candidate.units[b].x = tx;
        candidate.units[b].y = ty;
      } else {
        // Move a random unit to an unoccupied valid cell
        const occupied = new Set(
          boardIndices
            .map((i) => candidate.units[i])
            .filter((u) => u.x != null && u.y != null)
            .map((u) => `${u.x},${u.y}`)
        );
        const emptyCells = validCells.filter((c) => !occupied.has(`${c.x},${c.y}`));
        if (emptyCells.length > 0) {
          const a = boardIndices[Math.floor(nextRand() * boardIndices.length)];
          const targetCell = emptyCells[Math.floor(nextRand() * emptyCells.length)];
          candidate.units[a].x = targetCell.x;
          candidate.units[a].y = targetCell.y;
        } else if (boardIndices.length >= 2) {
          const a = boardIndices[0];
          const b = boardIndices[1 + Math.floor(nextRand() * (boardIndices.length - 1))];
          const tx = candidate.units[a].x;
          const ty = candidate.units[a].y;
          candidate.units[a].x = candidate.units[b].x;
          candidate.units[a].y = candidate.units[b].y;
          candidate.units[b].x = tx;
          candidate.units[b].y = ty;
        }
      }

      // Point-orient directional units adjacent to affected coordinates
      const candScore = polishFacingsAndStrategy(candidate);
      if (candScore >= curScore) {
        cur = candidate;
        curScore = candScore;
        if (candScore > bestScore) {
          bestScore = candScore;
          bestState = cloneOptimizerState(candidate);
        }
      }
    }
  }

  const afterSim = simulateRound(bestState);
  const afterGain = objectiveGain(afterSim);
  const improved = bestScore > beforeScore;

  return {
    improved,
    beforeGain,
    afterGain,
    delta: afterGain - beforeGain,
    state: improved ? bestState : rawState,
    sim: improved ? afterSim : baseSim,
  };
}

function rosterUnitEquivKey(u) {
  const eq = [...(u.equipment || [])].sort().join(",");
  const ev = Object.entries(u.customEvents || {})
    .filter(([, v]) => v !== "" && v != null)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join(",");
  return `${u.opId}|${u.quality === "initial" ? "i" : "e"}|${u.traitDisabled ? 1 : 0}|${u.salePrice ?? ""}|${eq}|${ev}`;
}

function generateMultisetCombinations(poolIndices, rawUnits, k) {
  // Group identical units so duplicate copies don't multiply equivalent combinations.
  // Preserve original order inside each group (currently placed units come first when sorted by caller).
  const groups = [];
  const byKey = new Map();
  for (const idx of poolIndices) {
    const key = rosterUnitEquivKey(rawUnits[idx]);
    let group = byKey.get(key);
    if (!group) {
      group = [];
      byKey.set(key, group);
      groups.push(group);
    }
    group.push(idx);
  }

  const suffixAvail = new Array(groups.length + 1).fill(0);
  for (let i = groups.length - 1; i >= 0; i--) {
    suffixAvail[i] = suffixAvail[i + 1] + groups[i].length;
  }

  const results = [];
  const chosen = [];
  function dfs(groupIdx, needed) {
    if (needed === 0) {
      results.push([...chosen]);
      return;
    }
    if (groupIdx >= groups.length || suffixAvail[groupIdx] < needed) return;
    const group = groups[groupIdx];
    const maxTake = Math.min(group.length, needed);
    const minTake = Math.max(0, needed - suffixAvail[groupIdx + 1]);
    for (let take = maxTake; take >= minTake; take--) {
      for (let i = 0; i < take; i++) chosen.push(group[i]);
      dfs(groupIdx + 1, needed - take);
      chosen.length -= take;
    }
  }
  dfs(0, k);
  return results;
}

/**
 * Inspect pool & limit eligibility for optimizing across currently placed field units + bench units.
 * Unplaced board units ("待摆放干员") are strictly excluded.
 */
function getRosterOptimizationMeta(rawState, maxExtra = MAX_ROSTER_EXTRA_UNITS) {
  const baseSim = simulateRound(rawState);
  const cols = baseSim.boardCols;
  const rows = baseSim.boardRows;
  const disabledSet = new Set(getBattlefieldMap(rawState.mapId)?.disabledCells ?? rawState.disabledCells ?? []);
  const validCells = buildValidCells(cols, rows, disabledSet);
  const maxFieldSlots = Math.min(validCells.length, baseSim.maxPopulation);

  const fieldIndices = [];
  const benchIndices = [];
  rawState.units.forEach((u, idx) => {
    if (u.zone === "bench") benchIndices.push(idx);
    else if (isPlacedOnValidCell(u, cols, rows, disabledSet)) fieldIndices.push(idx);
  });

  const poolIndices = [...fieldIndices, ...benchIndices];
  const poolCount = poolIndices.length;
  const targetCount = Math.min(maxFieldSlots, poolCount);
  const extraCount = Math.max(0, poolCount - targetCount);
  const isOverPop = fieldIndices.length > maxFieldSlots;

  return {
    baseSim,
    validCells,
    maxFieldSlots,
    fieldIndices,
    benchIndices,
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
 * Optimize both unit selection (from currently placed field units + bench units, excluding unplaced board units)
 * and board layout/facings/strategy target under the population and grid limit.
 * Refuses to run when (N - K) > maxExtra (default 4).
 */
function optimizeRosterLayout(rawState, options = {}) {
  const maxExtra = options.maxExtra ?? MAX_ROSTER_EXTRA_UNITS;
  const { targetBond, objectiveGain, scoreSimulation } = buildScoringHelpers(rawState, options);
  const meta = getRosterOptimizationMeta(rawState, maxExtra);
  const {
    baseSim,
    validCells,
    fieldIndices,
    benchIndices,
    poolIndices,
    poolCount,
    targetCount,
    extraCount,
    isOverPop,
    exceedsLimit,
  } = meta;

  const beforeGain = objectiveGain(baseSim);
  const beforeScore = scoreSimulation(baseSim);

  const baseResult = {
    improved: false,
    beforeGain,
    afterGain: beforeGain,
    delta: 0,
    poolCount,
    targetCount,
    extraCount,
    maxExtra,
    evaluatedCombinations: 0,
    movedToBoard: [],
    movedToBench: [],
    fixedOverPop: false,
    state: rawState,
    sim: baseSim,
  };

  if (poolCount === 0 || validCells.length === 0) {
    return { ...baseResult, status: "empty" };
  }
  if (exceedsLimit) {
    return { ...baseResult, status: "too_many" };
  }
  if (benchIndices.length === 0 && !isOverPop) {
    return { ...baseResult, status: "no_bench" };
  }

  const simUnitByUid = new Map(baseSim.units.map((u) => [u.uid, u]));
  const sortedCells = [...validCells].sort((a, b) => b.degree - a.degree);
  const priorityByIdx = new Map(
    poolIndices.map((idx) => {
      const u = rawState.units[idx];
      return [idx, computeUnitPriorityScore(u, simUnitByUid.get(u.uid), targetBond)];
    })
  );

  const directionalUids = new Set(
    baseSim.units
      .filter((unit) => (unit.hasPos || unit.zone === "bench") && unitNeedsFacing(unit))
      .map((unit) => unit.uid)
  );
  if (baseSim.strategy?.id === "band_clementia") {
    for (const idx of poolIndices) directionalUids.add(rawState.units[idx].uid);
  }
  const strategyNeedsTarget = Boolean(baseSim.strategy?.stackMeta?.needsTarget);
  const strategyIncludesBench = baseSim.strategy?.id === "band_gain";

  // Put currently placed units first in poolIndices so multiset tie-breaking prefers minimal churn
  const combinations = generateMultisetCombinations(poolIndices, rawState.units, targetCount);

  // Stage 1: Constructive placement + single facing/strategy polish for each unique K-combination
  const stage1Ranked = [];
  const skipInactiveTarget = !options.scoreMode || options.scoreMode !== "total";
  const canStrategyActivateTarget = baseSim.strategy?.id === "band_evolve" && targetBond === "suntShip";
  for (const chosenIndices of combinations) {
    const chosenSet = new Set(chosenIndices);
    const rankedChosen = [...chosenIndices].sort((a, b) => priorityByIdx.get(b) - priorityByIdx.get(a));
    const cand = cloneOptimizerState(rawState);

    for (const idx of poolIndices) {
      if (!chosenSet.has(idx)) {
        cand.units[idx].zone = "bench";
        cand.units[idx].x = null;
        cand.units[idx].y = null;
      }
    }
    rankedChosen.forEach((idx, rank) => {
      const cell = sortedCells[rank];
      cand.units[idx].zone = "board";
      cand.units[idx].x = cell ? cell.x : null;
      cand.units[idx].y = cell ? cell.y : null;
    });

    // Exact pruning: rotating facings / picking strategy target cannot activate an inactive target bond
    // (except band_evolve + suntShip). Skip expensive polish when target bond is inactive and scores 0.
    if (skipInactiveTarget && !canStrategyActivateTarget) {
      const quickSim = simulateRound(cand);
      const quickGain = objectiveGain(quickSim);
      if (!quickSim.bondViews[targetBond]?.active && quickGain === 0) {
        stage1Ranked.push({ score: scoreSimulation(quickSim), state: cand, chosenIndices: rankedChosen });
        continue;
      }
    }

    const targetUids = strategyNeedsTarget
      ? (strategyIncludesBench
          ? poolIndices.map((idx) => cand.units[idx].uid)
          : rankedChosen
              .filter((idx) => {
                const simU = simUnitByUid.get(cand.units[idx].uid);
                return !skipInactiveTarget || simU?.bonds.has(targetBond) || (simU?.battleTraits.length || 0) > 0;
              })
              .map((idx) => cand.units[idx].uid))
      : [];
    const effectiveTargetUids = targetUids.length > 0
      ? targetUids
      : (strategyNeedsTarget ? rankedChosen.map((idx) => cand.units[idx].uid) : []);

    const sc = polishActiveState(
      cand,
      rankedChosen,
      directionalUids,
      strategyNeedsTarget,
      effectiveTargetUids,
      scoreSimulation
    );
    stage1Ranked.push({ score: sc, state: cand, chosenIndices: rankedChosen });
  }

  stage1Ranked.sort((a, b) => b.score - a.score);

  // Stage 2: Full board layout optimization on top-M combinations
  const topLimit = Math.min(stage1Ranked.length, options.topCandidates ?? 4);
  const refineStarts = options.refineStarts ?? 1;
  const refineSteps = options.refineSteps ?? 20;

  let bestState = null;
  let bestScore = -1;

  for (let i = 0; i < topLimit; i++) {
    const entry = stage1Ranked[i];
    if (entry.score > bestScore) {
      bestScore = entry.score;
      bestState = entry.state;
    }
    const refined = optimizeBoardLayout(entry.state, {
      scoreMode: options.scoreMode,
      placedOnly: true,
      randomStarts: refineStarts,
      searchSteps: refineSteps,
    });
    const refScore = scoreSimulation(refined.sim);
    if (refScore > bestScore) {
      bestScore = refScore;
      bestState = refined.state;
    }
  }

  // Also check optimizing current field-only state when !isOverPop (e.g. if keeping bench units scores higher)
  if (!isOverPop && fieldIndices.length > 0) {
    const currentOnly = optimizeBoardLayout(rawState, {
      scoreMode: options.scoreMode,
      placedOnly: true,
    });
    const curOptScore = scoreSimulation(currentOnly.sim);
    if (curOptScore > bestScore) {
      bestScore = curOptScore;
      bestState = currentOnly.state;
    }
  }

  // Final thorough polish on the winning subset
  if (bestState) {
    const finalPolish = optimizeBoardLayout(bestState, {
      scoreMode: options.scoreMode,
      placedOnly: true,
      randomStarts: options.randomStarts ?? 3,
      searchSteps: options.searchSteps ?? 36,
    });
    const finalScore = scoreSimulation(finalPolish.sim);
    if (finalScore >= bestScore) {
      bestScore = finalScore;
      bestState = finalPolish.state;
    }
  }

  const shouldApply = Boolean(bestState) && (isOverPop || bestScore > beforeScore);
  const finalState = shouldApply ? bestState : rawState;
  const afterSim = shouldApply ? simulateRound(finalState) : baseSim;
  const afterGain = objectiveGain(afterSim);

  const beforeFieldUids = new Set(fieldIndices.map((idx) => rawState.units[idx].uid));
  const afterFieldUids = new Set(afterSim.fieldUnits.map((u) => u.uid));
  const movedToBoard = [];
  const movedToBench = [];
  if (shouldApply) {
    for (const idx of poolIndices) {
      const uid = rawState.units[idx].uid;
      const name = simUnitByUid.get(uid)?.displayName || uid;
      const wasField = beforeFieldUids.has(uid);
      const nowField = afterFieldUids.has(uid);
      if (!wasField && nowField) movedToBoard.push(name);
      else if (wasField && !nowField) movedToBench.push(name);
    }
  }

  return {
    status: "ok",
    improved: shouldApply,
    fixedOverPop: shouldApply && isOverPop,
    beforeGain,
    afterGain,
    delta: afterGain - beforeGain,
    poolCount,
    targetCount,
    extraCount,
    maxExtra,
    evaluatedCombinations: combinations.length,
    movedToBoard,
    movedToBench,
    state: finalState,
    sim: afterSim,
  };
}


// --- src/presets.mjs ---
const PRESETS = [
  {
    id: "heyak_dual_warfarin_437",
    name: "双华法琳 · 霍尔海雅",
    subtitle: "第 14 回合，灵巧、奥术与精准同步叠层",
    state: {
      round: 14,
      maxPopulation: 9,
      boardCols: 3,
      boardRows: 3,
      disabledCells: [],
      targetBond: "skillfulShip",
      strategyId: "band_limit", // 坚雷【正直教官】 R14 -> +14 上限
      strategyTargetUid: "u_heyak",
      bondActivationMode: "auto",
      manualActiveBonds: [],
      initialStacks: {},
      capJumpMode: true,
      globalEvents: {
        casts: 100,
      },
      rules: {
        rounding: "ceil",
        capOrder: "mult_first",
        duplicateGrantRule: "by_tier",
        stackCapBoosts: true,
        amiyaAfterCap: false,
      },
      units: [
        {
          uid: "u_mon3tr",
          opId: "char_4179_monstr", // Mon3tr
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 0,
          y: 0,
          facing: "down",
          equipment: [],
        },
        {
          uid: "u_ff0_1",
          opId: "char_171_bldsk", // 华法琳 1 (精锐)
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 0,
          facing: "down",
          equipment: [],
        },
        {
          uid: "u_amiya_1",
          opId: "char_1037_amiya3", // 阿米娅 1 (精锐)
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 0,
          y: 1,
          facing: "right",
          equipment: [],
        },
        {
          uid: "u_heyak",
          opId: "char_4027_heyak", // 霍尔海雅 (精锐 + 变形同构体 + 灵巧涡轮手套)
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 1,
          facing: "right",
          equipment: [ISOMORPHISM_ITEM_ID, "chess_item_2_10_e_a"],
        },
        {
          uid: "u_ff0_2",
          opId: "char_171_bldsk", // 华法琳 2 (普通)
          quality: "initial",
          traitDisabled: false,
          zone: "board",
          x: 2,
          y: 1,
          facing: "left",
          equipment: [],
        },
        {
          uid: "u_amiya_2",
          opId: "char_1037_amiya3", // 阿米娅 2 (精锐)
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 2,
          facing: "up",
          equipment: [],
        },
        {
          uid: "u_vvana",
          opId: "char_4098_vvana", // 薇薇安娜 (精锐，共奥术盟约给霍尔海雅+14上限，带同构转灵巧)
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 2,
          y: 0,
          facing: "left",
          equipment: [ISOMORPHISM_ITEM_ID, "chess_item_2_10_e_a"],
        },
        {
          uid: "u_filler_1",
          opId: "char_4082_qiubai", // 仇白 (凑灵巧激活人数 4/2，停用特质)
          quality: "initial",
          traitDisabled: true,
          zone: "board",
          x: 0,
          y: 2,
          facing: "right",
          equipment: [],
        },
        {
          uid: "u_filler_2",
          opId: "char_1027_greyy2", // 承曦格雷伊 (自带精准+灵巧，同时激活精准 2/2 与灵巧 5/2，停用特质)
          quality: "initial",
          traitDisabled: true,
          zone: "board",
          x: 2,
          y: 2,
          facing: "left",
          equipment: [],
        },
      ],
    },
  },
  {
    id: "pepe_qiubai_math_quiz",
    name: "佩佩 · 仇白空间传导",
    subtitle: "佩佩承接银灰与阿米娅的增益，为身后的仇白叠层",
    state: {
      round: 10,
      maxPopulation: 8,
      boardCols: 4,
      boardRows: 4,
      disabledCells: [],
      targetBond: "skillfulShip",
      strategyId: "band_limit", // 坚雷策略给佩佩收益远高于给仇白
      strategyTargetUid: "p_pepe",
      bondActivationMode: "auto",
      manualActiveBonds: [],
      initialStacks: {},
      capJumpMode: true,
      globalEvents: {
        casts: 60,
        sleepStun: 50,
        deploy: 1,
        kills: 10,
        nearKills: 10,
        element: 10,
        freeze: 10,
        fear: 10,
        nearDeploy: 3,
        falls: 1,
        gearHits: 20,
        gain: 0,
        includePrep: true,
        shopLevel: 5,
        refreshes: 0,
        obtained: 0,
        spent: 0,
        survivors: 6,
      },
      rules: {
        rounding: "ceil",
        capOrder: "mult_first",
        duplicateGrantRule: "by_tier",
        stackCapBoosts: true,
        amiyaAfterCap: false,
      },
      units: [
        {
          uid: "p_silverash",
          opId: "char_1045_svash2", // 1星凛御银灰 (+75%) 对准佩佩
          quality: "initial",
          traitDisabled: false,
          zone: "board",
          x: 2,
          y: 0,
          facing: "down",
          equipment: [],
        },
        {
          uid: "p_ff0",
          opId: "char_171_bldsk", // 1星华法琳 在仇白背后对准仇白
          quality: "initial",
          traitDisabled: false,
          zone: "board",
          x: 0,
          y: 1,
          facing: "right",
          equipment: [],
        },
        {
          uid: "p_qiubai",
          opId: "char_4082_qiubai", // 1星仇白 在佩佩身后一格
          quality: "initial",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 1,
          facing: "right",
          equipment: [],
        },
        {
          uid: "p_pepe",
          opId: "char_4058_pepe", // 1星佩佩 朝右（身后一格是仇白）
          quality: "initial",
          traitDisabled: false,
          zone: "board",
          x: 2,
          y: 1,
          facing: "right",
          equipment: [],
        },
        {
          uid: "p_m3",
          opId: "char_4179_monstr", // 1星Mon3tr (+30%) 同时覆盖仇白(1,1)与佩佩(2,1)
          quality: "initial",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 2,
          facing: "up",
          equipment: [],
        },
        {
          uid: "p_amiya",
          opId: "char_1037_amiya3", // 1星阿米娅 对准佩佩
          quality: "initial",
          traitDisabled: false,
          zone: "board",
          x: 2,
          y: 2,
          facing: "up",
          equipment: [],
        },
      ],
    },
  },
  {
    id: "qiubai_kjerag_107",
    name: "谢拉格仇白 · 银灰双阿米娅",
    subtitle: "仇白借同构加入谢拉格。保留华法琳末笔补满的 107 层对照",
    state: {
      round: 12,
      maxPopulation: 8,
      boardCols: 3,
      boardRows: 3,
      disabledCells: [],
      targetBond: "kjeragShip",
      strategyId: "band_amiya",
      strategyTargetUid: "",
      bondActivationMode: "force_active",
      manualActiveBonds: [],
      initialStacks: {},
      capJumpMode: true,
      globalEvents: {
        casts: 50,
        sleepStun: 20,
        deploy: 1,
        kills: 10,
        nearKills: 10,
        element: 10,
        freeze: 10,
        fear: 10,
        nearDeploy: 3,
        falls: 1,
        gearHits: 20,
        gain: 0,
        includePrep: true,
        shopLevel: 5,
        refreshes: 0,
        obtained: 0,
        spent: 0,
        survivors: 5,
      },
      rules: {
        rounding: "ceil",
        capOrder: "mult_first",
        duplicateGrantRule: "by_tier",
        warfarinLastProc: "always",
        stackCapBoosts: true,
        amiyaAfterCap: false,
      },
      units: [
        {
          uid: "q_ff0",
          opId: "char_171_bldsk",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 0,
          facing: "down",
          equipment: [],
        },
        {
          uid: "q_amiya1",
          opId: "char_1037_amiya3",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 0,
          y: 1,
          facing: "right",
          equipment: [],
        },
        {
          uid: "q_qiubai",
          opId: "char_4082_qiubai",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 1,
          facing: "right",
          equipment: [ISOMORPHISM_ITEM_ID, "chess_item_4_10_e_a"], // 变形同构体 + 谢拉格不融冰
        },
        {
          uid: "q_silverash",
          opId: "char_1045_svash2",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 2,
          y: 1,
          facing: "left",
          equipment: [],
        },
        {
          uid: "q_amiya2",
          opId: "char_1037_amiya3",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 2,
          facing: "up",
          equipment: [],
        },
      ],
    },
  },
  {
    id: "degen_kjerag_quad",
    name: "谢拉格锏 · 部署与开技",
    subtitle: "大帝策略支持锏反复部署，与开技叠层配合",
    state: {
      round: 14,
      maxPopulation: 9,
      boardCols: 4,
      boardRows: 3,
      disabledCells: [],
      targetBond: "kjeragShip",
      strategyId: "band_emperor",
      strategyTargetUid: "",
      bondActivationMode: "auto",
      manualActiveBonds: [],
      initialStacks: {},
      capJumpMode: true,
      globalEvents: {
        casts: 40,
        sleepStun: 20,
        deploy: 15,
        kills: 10,
        nearKills: 10,
        element: 10,
        freeze: 10,
        fear: 10,
        nearDeploy: 3,
        falls: 1,
        gearHits: 20,
        gain: 0,
        includePrep: true,
        shopLevel: 6,
        refreshes: 0,
        obtained: 0,
        spent: 0,
        survivors: 7,
      },
      rules: {
        rounding: "ceil",
        capOrder: "mult_first",
        duplicateGrantRule: "by_tier",
        stackCapBoosts: true,
        amiyaAfterCap: false,
      },
      units: [
        {
          uid: "d_m3",
          opId: "char_4179_monstr",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 0,
          y: 0,
          facing: "down",
          equipment: [],
        },
        {
          uid: "d_ff0",
          opId: "char_171_bldsk",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 0,
          facing: "down",
          equipment: [],
        },
        {
          uid: "d_amiya1",
          opId: "char_1037_amiya3",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 0,
          y: 1,
          facing: "right",
          equipment: [],
        },
        {
          uid: "d_degen",
          opId: "char_4116_blkkgt", // 锏
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 1,
          facing: "right",
          equipment: [],
        },
        {
          uid: "d_silverash",
          opId: "char_1045_svash2",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 2,
          y: 1,
          facing: "left",
          equipment: [],
        },
        {
          uid: "d_amiya2",
          opId: "char_1037_amiya3",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 2,
          facing: "up",
          equipment: [],
        },
        {
          uid: "d_vvana",
          opId: "char_4098_vvana",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 3,
          y: 0,
          facing: "left",
          equipment: [],
        },
        {
          uid: "d_yak",
          opId: "char_199_yak", // 角峰 凑3谢拉格激活
          quality: "initial",
          traitDisabled: true,
          zone: "board",
          x: 3,
          y: 2,
          facing: "left",
          equipment: [],
        },
      ],
    },
  },
  {
    id: "archetto_pallas_prep_battle",
    name: "双空弦 · 帕拉斯混叠阵",
    subtitle: "双空弦相向站位，配合帕拉斯与苏苏洛策略积累休整和战斗叠层",
    state: {
      round: 11,
      maxPopulation: 8,
      boardCols: 4,
      boardRows: 3,
      disabledCells: [],
      targetBond: "preciShip",
      strategyId: "band_prepfin",
      strategyTargetUid: "a_pallas",
      bondActivationMode: "auto",
      manualActiveBonds: [],
      initialStacks: {},
      capJumpMode: true,
      globalEvents: {
        casts: 50,
        sleepStun: 20,
        deploy: 1,
        kills: 10,
        nearKills: 10,
        element: 10,
        freeze: 10,
        fear: 10,
        nearDeploy: 3,
        falls: 1,
        gearHits: 20,
        gain: 0,
        includePrep: true,
        shopLevel: 5,
        refreshes: 0,
        obtained: 0,
        spent: 0,
        survivors: 5,
      },
      rules: {
        rounding: "ceil",
        capOrder: "mult_first",
        duplicateGrantRule: "by_tier",
        stackCapBoosts: true,
        amiyaAfterCap: false,
      },
      units: [
        {
          uid: "a_ff0",
          opId: "char_171_bldsk",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 0,
          facing: "down",
          equipment: [],
        },
        {
          uid: "a_pallas",
          opId: "char_485_pallas", // 帕拉斯 带变形同构转精准，对准空弦1
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 0,
          y: 1,
          facing: "right",
          equipment: [ISOMORPHISM_ITEM_ID, "chess_item_3_02_e_a"], // 变形同构体 + 精准狙击镜
        },
        {
          uid: "a_arch1",
          opId: "char_332_archet", // 空弦 1 朝右对准空弦 2
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 1,
          facing: "right",
          equipment: [],
        },
        {
          uid: "a_arch2",
          opId: "char_332_archet", // 空弦 2 朝左对准空弦 1
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 2,
          y: 1,
          facing: "left",
          equipment: [],
        },
        {
          uid: "a_amiya",
          opId: "char_1037_amiya3",
          quality: "elite",
          traitDisabled: false,
          zone: "board",
          x: 1,
          y: 2,
          facing: "up",
          equipment: [],
        },
      ],
    },
  },
];


// --- src/config.mjs ---


const CONFIG_VERSION = 2;
const LOCAL_CONFIG_KEY = "arknights_sp_regulation_stack_calc_v1";
const SHARED_CONFIG_KEY = "arknights_sp_regulation_shared_v1";
const STACK_DB_REQUEST_KEY = "arkwei_db_stack_request";
const SAVED_PRESETS_KEY = "arknights_sp_regulation_saved_presets_v1";
const LEGACY_MAP_IDS = {
  "01": "03", "02": "04", "03": "05", "04": "06", "05": "07", "06": "08",
  "09": "09", "10": "10", "11": "11", "12": "12",
};
const MIRRORED_FACING = { up: "down", down: "up" };

const EVENT_LIMITS = {
  casts: 999, sleepStun: 999, deploy: 999, kills: 999, nearKills: 999, element: 999,
  freeze: 999, fear: 999, nearDeploy: 999, falls: 999, switches: 999, gearHits: 999,
  gain: 99, refreshes: 99, obtained: 99, spent: 999, priorGains: 9999, survivors: 999,
};

function configRecord(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function configBoolean(value, fallback = false) {
  if (value === true || value === "true") return true;
  if (value === false || value === "false") return false;
  return fallback;
}

function normalizeEvents(value) {
  const events = configRecord(value);
  const normalized = {};
  for (const [key, max] of Object.entries(EVENT_LIMITS)) {
    const count = clampInteger(events[key], 0, max, null);
    if (count !== null) normalized[key] = count;
  }
  const level = clampInteger(events.shopLevel, 0, 6, null);
  if (level !== null) normalized.shopLevel = level;
  for (const key of ["includePrep", "includeNextPrepConvert"]) {
    const flag = configBoolean(events[key], null);
    if (flag !== null) normalized[key] = flag;
  }
  return normalized;
}

function boardCoordinate(value, size) {
  const coord = typeof value === "string" && value.trim() ? Number(value) : value;
  return Number.isInteger(coord) && coord >= 0 && coord < size ? coord : null;
}
function normalizeState(raw) {
  if (!Array.isArray(raw?.units)) throw new Error("Invalid configuration");

  const rules = configRecord(raw.rules);
  const map = getBattlefieldMap(raw.mapId);
  const boardCols = map?.cols ?? clampInteger(raw.boardCols, 2, 8, 3);
  const boardRows = map?.rows ?? clampInteger(raw.boardRows, 2, 8, 3);
  const disabledCells = Array.isArray(raw.disabledCells) ? raw.disabledCells : [];
  const manualActiveBonds = Array.isArray(raw.manualActiveBonds) ? raw.manualActiveBonds : [];
  const usedUids = new Set();
  const occupied = new Set();
  const disabled = new Set(map?.disabledCells ??
    disabledCells.filter((key) => typeof key === "string" && /^[0-7],[0-7]$/.test(key)));
  const units = [];
  for (const unit of raw.units) {
    if (!getOperator(unit?.opId)) continue;
    let uid = typeof unit.uid === "string" && unit.uid ? unit.uid : `unit_${units.length + 1}`;
    while (usedUids.has(uid)) uid += "_";
    usedUids.add(uid);

    const zone = unit.zone === "bench" ? "bench" : "board";
    const x = boardCoordinate(unit.x, boardCols);
    const y = boardCoordinate(unit.y, boardRows);
    const cell = `${x},${y}`;
    const hasPosition = zone === "board" && x !== null && y !== null && !disabled.has(cell) && !occupied.has(cell);
    if (hasPosition) occupied.add(cell);

    const salePrice = clampInteger(unit.salePrice, 0, 999, null);
    units.push({
      uid,
      opId: unit.opId,
      quality: unit.quality === "initial" ? "initial" : "elite",
      traitDisabled: configBoolean(unit.traitDisabled),
      zone,
      x: hasPosition ? x : null,
      y: hasPosition ? y : null,
      facing: Object.prototype.hasOwnProperty.call(DIRECTIONS, unit.facing) ? unit.facing : "right",
      equipment: Array.isArray(unit.equipment) ? unit.equipment.filter((id) => getEquipment(id)) : [],
      customEvents: normalizeEvents(unit.customEvents),
      ...(salePrice === null ? {} : { salePrice }),
    });
  }

  return {
    round: clampInteger(raw.round, 1, MAX_ROUND, 14),
    maxPopulation: clampInteger(raw.maxPopulation, 1, MAX_POPULATION, MAX_POPULATION),
    boardCols,
    boardRows,
    mapId: map?.id || "",
    disabledCells: [...disabled],
    targetBond: getBond(raw.targetBond)?.stackable ? raw.targetBond : "skillfulShip",
    strategyId: getStrategy(raw.strategyId) ? raw.strategyId : "",
    strategyTargetUid: usedUids.has(raw.strategyTargetUid) ? raw.strategyTargetUid : "",
    bondActivationMode: ["manual", "force_active"].includes(raw.bondActivationMode) ? raw.bondActivationMode : "auto",
    manualActiveBonds: [...new Set(manualActiveBonds.filter((id) => getBond(id)))],
    initialStacks: Object.fromEntries(
      Object.entries(configRecord(raw.initialStacks))
        .filter(([key]) => getBond(key))
        .map(([key, value]) => [key, clampInteger(value, 0, MAX_COVENANT_STACKS, 0)])
    ),
    capJumpMode: configBoolean(raw.capJumpMode, true),
    globalEvents: normalizeEvents(raw.globalEvents),
    rules: {
      rounding: ["floor", "round"].includes(rules.rounding) ? rules.rounding : "ceil",
      capOrder: rules.capOrder === "add_first" ? "add_first" : "mult_first",
      duplicateGrantRule: ["per_copy", "highest_only"].includes(rules.duplicateGrantRule) ? rules.duplicateGrantRule : "by_tier",
      stackCapBoosts: configBoolean(rules.stackCapBoosts, true),
    },
    units,
  };
}
function configEnvelope(state) {
  return { version: CONFIG_VERSION, state: normalizeState(state) };
}

function migrateLegacyBoard(state) {
  const map = getBattlefieldMap(LEGACY_MAP_IDS[state?.mapId]);
  if (!map || !Array.isArray(state.units)) return state;

  // The old battlefield rows were stored bottom to top. Mirror facings along with positions.
  const units = state.units.map((unit) => {
    if (!unit || unit.zone === "bench") return unit;
    const y = boardCoordinate(unit.y, map.rows);
    return { ...unit, y: y === null ? null : map.rows - 1 - y, facing: MIRRORED_FACING[unit.facing] ?? unit.facing };
  });
  return { ...state, mapId: map.id, units };
}
function readConfiguration(parsed) {
  if (Object.prototype.hasOwnProperty.call(configRecord(parsed), "version")) {
    if (parsed.version === CONFIG_VERSION) return normalizeState(parsed.state);
    if (parsed.version === 1) return normalizeState(migrateLegacyBoard(parsed.state));
    throw new Error("Unsupported configuration version");
  }
  return normalizeState(migrateLegacyBoard(parsed));
}
function encodeShareConfig(state) {
  const bytes = new TextEncoder().encode(JSON.stringify(configEnvelope(state)));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function decodeShareConfig(token) {
  if (!/^[A-Za-z0-9_-]+$/.test(token)) throw new Error("Invalid share link");
  const binary = atob(token.replace(/-/g, "+").replace(/_/g, "/"));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return readConfiguration(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)));
}

function readWorkspace(storage, key) {
  const saved = storage?.getItem(key);
  if (!saved) return null;
  const parsed = JSON.parse(saved);
  return { state: readConfiguration(parsed), view: parsed.view };
}

function writeWorkspace(storage, key, state, view) {
  storage.setItem(key, JSON.stringify({ ...configEnvelope(state), view }));
}
function readLocalWorkspace(storage) {
  return readWorkspace(storage, LOCAL_CONFIG_KEY);
}
function readLocalConfig(storage) {
  return readLocalWorkspace(storage)?.state ?? null;
}
function writeLocalConfig(storage, state, view) {
  writeWorkspace(storage, LOCAL_CONFIG_KEY, state, view);
}
function sendStackDbRequest(hash) {
  try {
    window.localStorage.setItem(STACK_DB_REQUEST_KEY, JSON.stringify({ hash, expiresAt: Date.now() + 30_000 }));
  } catch {
    // The link also carries the action if storage is unavailable.
  }
}
function takeStackDbRequest() {
  try {
    const storage = window.localStorage;
    const saved = storage.getItem(STACK_DB_REQUEST_KEY);
    if (saved === null) return "";
    storage.removeItem(STACK_DB_REQUEST_KEY);
    const { hash, expiresAt } = JSON.parse(saved);
    return typeof hash === "string" && expiresAt > Date.now() ? hash : "";
  } catch {
    return "";
  }
}
function readSharedWorkspace(storage, token) {
  return readWorkspace(storage, `${SHARED_CONFIG_KEY}:${token}`);
}
function readSharedSession(storage, token) {
  return readSharedWorkspace(storage, token)?.state ?? null;
}
function writeSharedSession(storage, token, state, view) {
  writeWorkspace(storage, `${SHARED_CONFIG_KEY}:${token}`, state, view);
}
function clearSharedSession(storage, token) {
  storage?.removeItem(`${SHARED_CONFIG_KEY}:${token}`);
}
function readSavedPresets(storage) {
  const entries = JSON.parse(storage.getItem(SAVED_PRESETS_KEY) || "[]");
  if (!Array.isArray(entries)) return [];
  return entries.flatMap((entry) => {
    if (typeof entry?.id !== "string" || !entry.id.startsWith("user-") ||
      typeof entry.name !== "string" || !entry.name.trim()) return [];
    try {
      return [{ id: entry.id, name: entry.name, state: readConfiguration(entry.config) }];
    } catch (_) {
      return [];
    }
  });
}
function writeSavedPresets(storage, presets) {
  storage.setItem(SAVED_PRESETS_KEY, JSON.stringify(presets.map(({ id, name, state }) => ({
    id, name, config: configEnvelope(state),
  }))));
}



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

// --- src/app.mjs ---







// Crisp 1.8px-stroke authored SVG icons (no emoji icons)
const ICONS = {
  up: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3M4 7l4-4 4 4"/></svg>`,
  down: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v10M4 9l4 4 4-4"/></svg>`,
  left: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8H3M7 4L3 8l4 4"/></svg>`,
  right: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`,
  optimize: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.5l1.6 3.9 3.9 1.6-3.9 1.6L8 12.5 6.4 8.6 2.5 7l3.9-1.6L8 1.5z"/><path d="M12.5 11.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/></svg>`,
  copy: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.8"/><path d="M3.5 10.5h-1A1.5 1.5 0 0 1 1 9V2.5A1.5 1.5 0 0 1 2.5 1H9a1.5 1.5 0 0 1 1.5 1.5v1"/></svg>`,
  trash: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5h11M5.5 4.5V3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5M4 4.5l.7 9a1.5 1.5 0 0 0 1.5 1.4h3.6a1.5 1.5 0 0 0 1.5-1.4l.7-9"/></svg>`,
  block: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M3.8 3.8l8.4 8.4"/></svg>`,
  undo: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5H10a3.5 3.5 0 1 1 0 7H7.5"/><path d="M6.8 4L4.2 6.5 6.8 9"/></svg>`,
  plus: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>`,
  book: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M8 4C6 2.5 4 2.5 1.5 3v9c2.5-.5 4.5-.5 6.5 1 2-1.5 4-1.5 6.5-1V3C12 2.5 10 2.5 8 4v9"/></svg>`,
};

const CLOCKWISE_NEXT = { up: "right", right: "down", down: "left", left: "up" };
const STACKABLE_BONDS = GAME_DATA.bonds.filter((bond) => bond.stackable);
const BUILT_IN_PRESETS = PRESETS.map((preset) => ({ ...preset, state: normalizeState(preset.state) }));

const EXTRA_STACK_EQUIPS = [
  { id: "chess_item_2_08_e_a", label: "卫戍推荐信(普 · 休整+1)" },
  { id: "chess_item_2_08_e_b", label: "卫戍推荐信(进 · 休整+2)" },
  { id: "chess_item_3_13_e_a", label: "多功能补剂(普 · 伤叠临时12)" },
  { id: "chess_item_3_13_e_b", label: "多功能补剂(进 · 伤叠临时24)" },
];

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function presetMatches(preset, state) {
  // Switching the bond display does not edit the lineup.
  return JSON.stringify({ ...preset.state, targetBond: "" }) === JSON.stringify({ ...state, targetBond: "" });
}

function loadSavedPresets() {
  try {
    return readSavedPresets(window.localStorage);
  } catch (_) {
    return [];
  }
}

let savedPresets = loadSavedPresets();

function findPreset(id) {
  return savedPresets.find((preset) => preset.id === id) || BUILT_IN_PRESETS.find((preset) => preset.id === id);
}

function loadLocalState() {
  const defaultPreset = savedPresets[0] || BUILT_IN_PRESETS[0];
  const fallback = { state: defaultPreset.state, presetId: defaultPreset.id, needsDefaultBond: true };
  try {
    const saved = readLocalWorkspace(window.localStorage);
    if (saved) {
      const { state, view } = saved;
      // Old workspaces used manual counts by default before the mode covered all battle events.
      if (!view?.battleModeVersion) state.capJumpMode = true;
      const presetId = view?.presetId ?? [...savedPresets, ...BUILT_IN_PRESETS].find((preset) => presetMatches(preset, state))?.id ?? "";
      return { state, presetId, needsDefaultBond: !view, message: "", fromStorage: true };
    }
  } catch (_) {
    return { ...fallback, message: "无法读取本地配置，已载入默认阵容。" };
  }
  return { ...fallback, message: "" };
}

function loadPageConfig() {
  const hash = typeof window === "undefined" ? "" : window.location.hash;
  if (hash.startsWith("#cfg=")) {
    const token = hash.slice(5);
    try {
      const state = decodeShareConfig(token);
      let saved = null;
      try {
        saved = readSharedWorkspace(window.sessionStorage, token);
      } catch (_) {
        // The link can still be opened if session storage is unavailable.
      }
      return { state: saved?.state || state, token, presetId: saved?.view?.presetId || "", message: "" };
    } catch (_) {
      return { ...loadLocalState(), message: "无法打开分享配置，已载入我的配置。" };
    }
  }
  return loadLocalState();
}

const STACK_DB_HASH = /^#(addOp|strategy)=/;
function parseStackDbHash(hash = "") {
  if (typeof hash !== "string") return null;
  const match = STACK_DB_HASH.exec(hash);
  if (!match) return null;
  const type = match[1];
  try {
    const id = decodeURIComponent(hash.slice(match[0].length));
    return (type === "addOp" ? getOperator(id) : getStrategy(id)) ? { type, id } : null;
  } catch {
    return null;
  }
}

const startup = loadPageConfig();
let sharedToken = startup.token || "";
let appState = normalizeState(startup.state);
const uiState = {
  activePresetId: startup.presetId,
  selectedUid: startup.presetId ? appState.units[3]?.uid || appState.units[0]?.uid || "" : "",
  terrainEditMode: false,
  pickerQuery: "",
  pickerRole: "all",
  pickerBond: "",
  showAllBonds: false,
  needsDefaultBond: startup.needsDefaultBond,
  chartMultiRound: true,
  mergeAmiyaRows: true,
  optMessage: "",
  optTone: "ok",
  optPending: false,
  toast: startup.message,
  manualShareUrl: "",
  advancedEventsOpen: false,
  rulesOpen: false,
};

let uidCounter = Date.now() % 100000;
function nextUid() {
  do {
    uidCounter += 1;
  } while (appState.units.some((unit) => unit.uid === `u_${uidCounter}`));
  return `u_${uidCounter}`;
}

const MAX_UNDO_STEPS = 40;
const undoStack = [];
let lastCommittedStateJson = JSON.stringify(appState);
let lastCommittedMeta = { selectedUid: uiState.selectedUid, activePresetId: uiState.activePresetId };

function syncUndoBaseline() {
  lastCommittedStateJson = JSON.stringify(appState);
  lastCommittedMeta = { selectedUid: uiState.selectedUid, activePresetId: uiState.activePresetId };
}

function resetUndoHistory() {
  undoStack.length = 0;
  syncUndoBaseline();
}

function saveState({ recordUndo = true } = {}) {
  appState = normalizeState(appState);
  const nextJson = JSON.stringify(appState);
  if (recordUndo && nextJson !== lastCommittedStateJson) {
    undoStack.push({
      stateJson: lastCommittedStateJson,
      selectedUid: lastCommittedMeta.selectedUid,
      activePresetId: lastCommittedMeta.activePresetId,
    });
    if (undoStack.length > MAX_UNDO_STEPS) undoStack.shift();
  }
  syncUndoBaseline();
  const view = { presetId: uiState.activePresetId, battleModeVersion: 1 };
  try {
    if (sharedToken) writeSharedSession(window.sessionStorage, sharedToken, appState, view);
    else writeLocalConfig(window.localStorage, appState, view);
  } catch (_) {
    uiState.toast = "浏览器存储不可用，可导出配置以保留改动。";
  }
}

function undoLastChange() {
  if (!undoStack.length || uiState.optPending) return false;
  const previous = undoStack.pop();
  appState = normalizeState(JSON.parse(previous.stateJson));
  uiState.activePresetId = previous.activePresetId || "";
  uiState.selectedUid = appState.units.some((u) => u.uid === previous.selectedUid) ? previous.selectedUid : "";
  uiState.terrainEditMode = false;
  uiState.optMessage = "";
  uiState.optTone = "ok";
  uiState.toast = "已撤销上一步操作。";
  saveState({ recordUndo: false });
  renderApp();
  return true;
}

function resetBoardSelection(selectedUid = "") {
  uiState.selectedUid = selectedUid;
  uiState.terrainEditMode = false;
  uiState.optMessage = "";
  uiState.optTone = "ok";
}

function applyLoadedConfig(config) {
  appState = normalizeState(config.state);
  sharedToken = config.token || "";
  uiState.activePresetId = config.presetId;
  uiState.showAllBonds = false;
  uiState.needsDefaultBond = config.needsDefaultBond;
  uiState.toast = config.message;
  uiState.manualShareUrl = "";
  resetBoardSelection();
  resetUndoHistory();
}

function consumeStackDbRequest({ reloadWorkspace = false } = {}) {
  const { hash } = window.location;
  const fromHash = STACK_DB_HASH.test(hash);
  if (hash && !fromHash) return false;
  const pending = takeStackDbRequest();
  const request = parseStackDbHash(hash || pending);
  if (!request) return fromHash;

  if (reloadWorkspace) {
    const local = loadLocalState();
    if (sharedToken || (local.fromStorage && JSON.stringify(local.state) !== JSON.stringify(appState))) {
      applyLoadedConfig(local);
    }
  }
  let message;
  if (request.type === "addOp") {
    stageOperatorInLineup(request.id);
    message = `已从规程数据库将「${getOperator(request.id).name}」加入整备区`;
  } else {
    appState.strategyId = request.id;
    const strategy = getStrategy(request.id);
    const title = /^【([^】]+)】/.exec(strategy.description)?.[1] ?? strategy.name;
    message = `已从规程数据库切换策略为「${title}」`;
  }
  uiState.needsDefaultBond = false;
  uiState.optMessage = "";
  uiState.manualShareUrl = "";
  uiState.toast = message;
  saveState();
  if (uiState.toast !== message) uiState.toast = `${message}。 ${uiState.toast}`;
  if (fromHash) {
    const url = new URL(window.location.href);
    url.hash = "";
    setToolUrl(url.href);
  }
  return true;
}

function finishSharedSession(saveLocally) {
  if (saveLocally) {
    try {
      writeLocalConfig(window.localStorage, appState, { presetId: uiState.activePresetId });
    } catch (_) {
      uiState.toast = "无法保存到本地，可导出当前配置。";
      renderApp();
      return;
    }
  }
  try {
    const url = new URL(window.location.href);
    url.hash = "";
    setToolUrl(url.href);
  } catch (_) {
    window.location.hash = "";
  }
  try {
    clearSharedSession(window.sessionStorage, sharedToken);
  } catch (_) {
    // Exiting the share URL also exits the session.
  }
  if (saveLocally) {
    sharedToken = "";
    uiState.toast = "已保存到我的本地配置。";
    uiState.manualShareUrl = "";
  } else {
    applyLoadedConfig(loadLocalState());
    uiState.toast ||= "已返回我的配置。";
  }
  renderApp();
}

async function copyShareLink() {
  const url = new URL(window.location.href);
  url.hash = `cfg=${encodeShareConfig(appState)}`;
  const link = location.protocol === "file:" ? "https://arkwei.yinkuns7.top/index.html" + url.hash : url.href;
  let copied = false;
  try {
    await navigator.clipboard.writeText(link);
    copied = true;
  } catch (_) {
    const field = document.createElement("textarea");
    field.className = "clipboard-buffer";
    field.value = link;
    field.readOnly = true;
    const focused = document.activeElement;
    document.body.append(field);
    field.select();
    try {
      copied = document.execCommand("copy");
    } catch (_) {
      // The link remains available to copy manually.
    } finally {
      field.remove();
      focused?.focus({ preventScroll: true });
    }
  }
  uiState.manualShareUrl = copied ? "" : link;
  uiState.toast = copied ? "分享链接已复制。" : "请复制下方的分享链接。";
  renderApp();
  if (!copied) {
    const field = document.getElementById("manual-share-url");
    field.focus();
    field.select();
  }
}

/**
 * Determine which cells on the board are highlighted by/for the currently selected unit
 */
function computeCellHighlights(sim, selectedUid) {
  const targets = new Set();
  const sources = new Set();
  if (!selectedUid) return { targets, sources };

  const sel = sim.fieldUnits.find((u) => u.uid === selectedUid);
  if (!sel || !sel.hasPos) return { targets, sources };

  const checkAffects = (giver, rec) => {
    if (giver.traitDisabled || !giver.hasPos || !rec.hasPos || giver.uid === rec.uid) return false;
    const allTraits = [...giver.prepTraits, ...giver.battleTraits];
    for (const t of allTraits) {
      const p = t.params || {};
      const eff = t.effectType || "";
      if (t.recipientTrait && !p.check_bond_id && isAtFacingOffset(giver, rec, 1)) return true; // 华法琳 / 阿米娅
      if (p.key?.endsWith("bondstackmax")) {
        if (p.range_id === "1-1" && isAtFacingOffset(giver, rec, 1)) return true; // 银灰
        if (p.range_id === "x-4" && isInSurrounding8(giver, rec)) return true; // Mon3tr
      }
      if (p.bond_type === "bond_allinrange" && isAtFacingOffset(giver, rec, -1)) return true; // 佩佩身后
      if (eff === "SERVER_ADD_BOND_POSITION" || eff === "SERVER_ADD_BOND_POSITION_COUNT_SELL_PRICE") {
        const off = p.dir === "behind" ? -1 : 1;
        if (isAtFacingOffset(giver, rec, off)) return true;
      }
      if (
        eff === "SERVER_TRIGGER_ANOTHER" ||
        eff === "SERVER_TRIGGER_FRONT_COUNT" ||
        eff === "SERVER_FRONT_SAME_EFFECT_PREP_FIN"
      ) {
        if (isAtFacingOffset(giver, rec, 1) || (p.count === 2 && isAtFacingOffset(giver, rec, 2))) return true;
      }
    }
    return false;
  };

  // Highlight cells `sel` points to even if currently empty, for clear spatial feedback!
  if (!sel.traitDisabled) {
    const allTraits = [...sel.prepTraits, ...sel.battleTraits];
    const dir = DIRECTIONS[sel.facing] || DIRECTIONS.right;
    for (const t of allTraits) {
      const p = t.params || {};
      const eff = t.effectType || "";
      if ((t.recipientTrait && !p.check_bond_id) || p.range_id === "1-1" || eff === "SERVER_FRONT_SAME_EFFECT_PREP_FIN") {
        targets.add(`${sel.x + dir.dx},${sel.y + dir.dy}`);
      }
      if (eff === "SERVER_TRIGGER_FRONT_COUNT" || eff === "SERVER_TRIGGER_ANOTHER") {
        targets.add(`${sel.x + dir.dx},${sel.y + dir.dy}`);
        if (p.count === 2) targets.add(`${sel.x + dir.dx * 2},${sel.y + dir.dy * 2}`);
      }
      if (p.bond_type === "bond_allinrange") {
        targets.add(`${sel.x - dir.dx},${sel.y - dir.dy}`);
      }
      if (eff === "SERVER_ADD_BOND_POSITION" || eff === "SERVER_ADD_BOND_POSITION_COUNT_SELL_PRICE") {
        const off = p.dir === "behind" ? -1 : 1;
        targets.add(`${sel.x + dir.dx * off},${sel.y + dir.dy * off}`);
      }
      if (p.range_id === "x-4" && p.key?.endsWith("bondstackmax")) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx !== 0 || dy !== 0) targets.add(`${sel.x + dx},${sel.y + dy}`);
          }
        }
      }
    }
  }

  for (const other of sim.fieldUnits) {
    if (other.uid === sel.uid || !other.hasPos) continue;
    if (checkAffects(other, sel)) {
      sources.add(`${other.x},${other.y}`);
    }
  }

  return { targets, sources };
}

function findFirstFreeCell(cols, rows, disabledSet, units) {
  const used = new Set(
    units.filter((u) => u.zone !== "bench" && u.x != null && u.y != null).map((u) => `${u.x},${u.y}`)
  );
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const k = `${x},${y}`;
      if (!disabledSet.has(k) && !used.has(k)) return { x, y };
    }
  }
  return { x: null, y: null };
}

function stageOperatorInLineup(opId, preferredCell) {
  const newUnit = {
    uid: nextUid(),
    opId,
    quality: "elite",
    traitDisabled: false,
    zone: preferredCell ? "board" : "bench",
    x: preferredCell?.x ?? null,
    y: preferredCell?.y ?? null,
    facing: "right",
    equipment: [],
    customEvents: {},
  };
  appState.units.push(newUnit);
  uiState.selectedUid = newUnit.uid;
  uiState.optMessage = "";
}

function addOperatorToLineup(opId, preferredCell) {
  if (preferredCell && (!isUsableCell(preferredCell.x, preferredCell.y) || appState.units.some(
    (unit) => unit.zone === "board" && unit.x === preferredCell.x && unit.y === preferredCell.y
  ))) return;
  stageOperatorInLineup(opId, preferredCell);
  saveState();
  renderApp();
}

function moveOrSwapUnit(uid, zone, x = null, y = null, occupantUid = "") {
  if (x !== null && !isUsableCell(x, y)) return;
  const srcUnit = appState.units.find((u) => u.uid === uid);
  if (!srcUnit || occupantUid === uid || (srcUnit.zone === zone && srcUnit.x === x && srcUnit.y === y && !occupantUid)) return;
  const occupant = x !== null
    ? appState.units.find((u) => u.zone === "board" && u.x === x && u.y === y)
    : appState.units.find((u) => u.uid === occupantUid);
  if (occupant === srcUnit) return;
  if (occupant) {
    Object.assign(occupant, { zone: srcUnit.zone, x: srcUnit.x, y: srcUnit.y });
  }
  Object.assign(srcUnit, { zone, x, y });
  uiState.selectedUid = uid;
  uiState.optMessage = "";
  saveState();
  renderApp();
}

function isUsableCell(x, y) {
  return Number.isInteger(x) && x >= 0 && x < appState.boardCols &&
    Number.isInteger(y) && y >= 0 && y < appState.boardRows &&
    !appState.disabledCells.includes(`${x},${y}`);
}

function renderSessionBanner() {
  return sharedToken ? `
    <section class="session-banner" aria-label="分享会话">
      <div><strong>分享会话</strong><span>此配置在当前标签页独立保存。</span></div>
      <div class="session-actions">
        <button type="button" class="btn btn-sm btn-soft" data-action="save-shared-config">保存到我的本地配置</button>
        <button type="button" class="btn btn-sm" data-action="return-local-config">返回我的配置</button>
      </div>
    </section>` : "";
}

function renderNotice() {
  return uiState.toast ? `<div class="toast">
    <div class="toast-row">
      <span>${escapeHtml(uiState.toast)}</span>
      <button type="button" class="btn btn-sm" data-action="dismiss-toast" aria-label="关闭提示">关闭</button>
    </div>
    ${uiState.manualShareUrl ? `<input id="manual-share-url" class="input" type="text"
      aria-label="分享链接" readonly value="${escapeHtml(uiState.manualShareUrl)}" />` : ""}
  </div>` : "";
}

function renderDbReference(type, id, name, quality = "") {
  const label = escapeHtml(`查看${name}详情`);
  return `<button type="button" class="db-ref-link" data-db-ref="#${type}=${encodeURIComponent(id)}"
    ${quality ? `data-quality="${quality}"` : ""} aria-haspopup="dialog" aria-label="${label}" title="${label}">${ICONS.book}</button>`;
}

function renderDbEquipmentReference(item) {
  return renderDbReference("equip", item.id, item.name);
}

let dbReferenceLoad;
function loadDbReferences() {
  if (!dbReferenceLoad) {
    dbReferenceLoad = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = document.querySelector("[data-db-source]").dataset.dbSource;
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
      uiState.toast = "规程数据库未收录这条记录。";
      renderApp();
    }
  } catch {
    uiState.toast = "详情暂时无法加载，请重试。";
    renderApp();
  } finally {
    trigger.removeAttribute("aria-busy");
  }
}

function renderSimControlsCard(sim, currentPreset) {
  const { strategy: strat, globalEvents, rules } = sim;
  const needsTarget = Boolean(strat?.stackMeta?.needsTarget);
  const strategyOptions = [
    ["", "无开局策略"],
    ...GAME_DATA.strategies.filter((s) => s.stackMeta).map((s) =>
      [s.id, `${s.name} · ${s.stackMeta.badge}`, "叠层与休整策略", s.description]
    ),
    ...GAME_DATA.strategies.filter((s) => !s.stackMeta).map((s) =>
      [s.id, s.name, "其他策略", s.description]
    ),
  ];
  const field = (id, label, control, reference = "") =>
    `<div class="field">${reference
      ? `<div class="field-label"><label for="${id}">${label}</label>${reference}</div>`
      : `<label class="field-label" for="${id}">${label}</label>`}${control}</div>`;
  const choice = (id, label, value, options, settings, reference) =>
    field(id, label, renderCustomSelect(id, label, value, options, settings), reference);
  const number = (key, label, value, min, max, disabled) => field(
    `inp-${key}`, label,
    renderNumberField(`inp-${key}`, key, value, min, max, label, disabled)
  );

  const eventFields = [
    ["sleepStun", "沉睡或眩晕次数", 0, 999],
    ["deploy", "每名干员部署次数", 0, 999],
    ["kills", "本人击倒敌人数", 0, 999],
    ["nearKills", "范围内敌人倒地次数", 0, 999],
    ["element", "元素爆发次数", 0, 999],
    ["freeze", "范围内冻结次数", 0, 999],
    ["fear", "范围内恐惧次数", 0, 999],
    ["nearDeploy", "范围内友方部署次数", 0, 999],
    ["falls", "本人倒地或替换次数", 0, 999],
    ["switches", "倒地召援次数", 0, 999],
    ["gearHits", "补剂伤害触发次数", 0, 999],
    ["gain", "获得干员次数", 0, 99],
    ["shopLevel", "调度中心等级", 0, 6],
    ["refreshes", "刷新商店次数", 0, 99],
    ["obtained", "招募干员数", 0, 99],
    ["spent", "消耗资金", 0, 999],
  ];
  const representedBonds = new Set(sim.units.flatMap((unit) => [...unit.bonds]));
  const initialStackBonds = STACKABLE_BONDS.filter((bond) => representedBonds.has(bond.id))
    .sort((a, b) => Number(sim.bondViews[b.id].active) - Number(sim.bondViews[a.id].active));

  return `
    <section class="surface-card settings-card">
      <div class="card-header"><h2 class="card-title">阵容预设</h2></div>

      <div class="preset-strip" role="group" aria-label="阵容预设">
        ${savedPresets.map((p) => {
          const active = currentPreset?.id === p.id;
          return `
            <button type="button" class="preset-chip is-user ${active ? "is-active" : ""}"
              data-action="load-preset" data-preset="${escapeHtml(p.id)}" title="我的预设：${escapeHtml(p.name)}"
              aria-pressed="${active}"><span class="preset-tag">我的</span>${escapeHtml(p.name)}</button>
          `;
        }).join("")}
        ${BUILT_IN_PRESETS.map((p) => {
          const active = currentPreset?.id === p.id;
          return `
            <button type="button" class="preset-chip ${active ? "is-active" : ""}"
              data-action="load-preset" data-preset="${escapeHtml(p.id)}" title="${escapeHtml(p.subtitle)}"
              aria-pressed="${active}">${escapeHtml(p.name)}</button>
          `;
        }).join("")}
      </div>

      <div class="field-grid-4">
        ${field("inp-round", "当前回合", renderStepper("inp-round", "round", sim.round, 1, MAX_ROUND, "回合数"))}
        ${field("inp-pop", "人口上限", renderStepper("inp-pop", "maxPopulation", sim.maxPopulation, 1, MAX_POPULATION, "人口上限"))}
        ${number("casts", "单回合开技次数", globalEvents.casts, 0, 999, appState.capJumpMode)}
        ${choice("sel-capjump", "战斗叠层模式", appState.capJumpMode, [
          ["false", "按设定次数结算"], ["true", "满足全部叠层条件"],
        ], { change: "capJumpMode" })}
      </div>

      <div class="field-grid-strategy ${needsTarget ? "" : "no-target"}">
        <div class="field-strat-main">
          ${choice("sel-strategy", "开局策略", appState.strategyId, strategyOptions, { search: true, change: "strategyId" },
            strat ? renderDbReference("strategy", strat.id, strat.name) : "")}
        </div>
        ${needsTarget ? choice("sel-strat-target", "策略指定目标", appState.strategyTargetUid, [
          ["", "未指定目标"],
          ...sim.units.map((u) => [u.uid, `${u.displayName}（${u.qualityLabel}）`]),
        ], { search: sim.units.length > 8, change: "strategyTargetUid" }) : ""}
        ${choice("sel-bond-mode", "盟约激活判定", appState.bondActivationMode, [
          ["auto", "按阵容自动激活"], ["force_active", "强制全部激活"],
          ...(appState.bondActivationMode === "manual" ? [["manual", "按已配置的盟约激活"]] : []),
        ], { change: "bondActivationMode" })}
      </div>
      ${appState.capJumpMode ? '<p class="board-hint">自动补足开技、击倒、眩晕、冻结等次数，叠至各特质上限。仍需满足站位和盟约要求。单人开技设置优先，无上限效果按设定次数计算。</p>' : ""}
      ${renderDisclosure("advancedEvents", "触发次数、休整与起始层数", uiState.advancedEventsOpen, `
        <div class="field-grid">
          ${eventFields.map(([key, label, min, max]) => number(key, label, globalEvents[key], min, max)).join("")}
          ${choice("sel-include-prep", "休整期叠层", globalEvents.includePrep, [
            ["true", "计入休整期叠层"], ["false", "仅计战斗期叠层"],
          ], { change: "includePrep" })}
          ${initialStackBonds.map((bond) =>
            number(`initialStacks-${bond.id}`, `${bond.name}起始层数`,
              sim.bondViews[bond.id].initialPermanent, 0, MAX_COVENANT_STACKS)
          ).join("")}
        </div>`)}

      ${renderDisclosure("rules", "进阶结算规则", uiState.rulesOpen, `
        <div class="field-grid">
          ${choice("sel-duplicate-grant", "同名赋予特质", rules.duplicateGrantRule, [
            ["by_tier", "同级共享上限且叠层倍增，异级独立"], ["per_copy", "逐副本分别计入"], ["highest_only", "单目标同名取最高"],
          ], { change: "duplicateGrantRule" })}
          ${choice("sel-rounding", "取整方式", rules.rounding, [
            ["ceil", "向上取整"], ["floor", "向下取整"], ["round", "四舍五入"],
          ], { change: "rounding" })}
          ${choice("sel-cap-order", "上限结算顺序", rules.capOrder, [
            ["mult_first", "先乘算取整，再加算"], ["add_first", "先加算，再乘算取整"],
          ], { change: "capOrder" })}
        </div>`)}
    </section>`;
}

function renderActiveCovenants(sim) {
  const heading = appState.bondActivationMode === "auto" ? "阵容盟约" : "试算激活盟约";
  const layerTiers = new Set(["swiftShip", "skillfulShip", "visiShip", "miraShip", "investShip", "raidShip"]);
  const represented = Object.values(sim.bondViews).filter((bond) => bond.distinctCount > 0).map((bond) => {
    const harmony = sim.bondViews.maniShip.distinctCount > 0 ? bond.harmonyBonus : 0;
    const count = bond.distinctCount + harmony;
    const active = bond.id === "soloShip" ? count === 1 : count >= bond.minimum;
    return { bond, harmony, active };
  }).sort((a, b) => Number(b.active) - Number(a.active));
  return `
    <div class="covenant-bar" aria-label="${heading}">
      <span class="field-label">${heading}</span>
      ${represented.length ? `<ul class="covenant-list">${represented.map(({ bond, harmony, active }) => {
        const second = bond.thresholds[1];
        const byLayer = layerTiers.has(bond.id);
        const progress = byLayer ? bond.initialPermanent : bond.phaseCount - bond.harmonyBonus + harmony;
        const tier = active ? (second !== undefined && progress >= second ? 2 : 1) : 0;
        const trial = !active && bond.active;
        const bonus = harmony ? ` +${harmony} 调和` : "";
        const status = tier === 2 ? "Ⅱ阶" : tier === 1 ? "已激活" : trial ? "试算开启" : "未激活";
        const next = second !== undefined && tier === 1 ? `，Ⅱ阶 ${second} ${byLayer ? "层" : "人"}` : "";
        return `<li class="covenant-badge" data-tier="${tier}" data-bond="${bond.id}"
          title="${bond.name}：${bond.distinctCount} 人${bonus}，${status}，激活门槛 ${bond.minimum} 人${next}">
          <span class="covenant-emblem"><img src="./assets/covenants/${bond.id}.svg" alt="" width="23" height="23"></span>
          <span class="covenant-label">
            <span>${bond.name} <strong>${bond.distinctCount}</strong>${bonus ? `<small aria-label="${bonus}"> +${harmony}</small>` : ""}</span>
            <span class="covenant-status">${status}</span>
          </span>
        </li>`;
      }).join("")}</ul>` : '<span class="strip-empty">暂无盟约成员</span>'}
    </div>`;
}

function renderUnitStrip(label, zone, units) {
  return `
    <div class="bench-section">
      <div class="field-label"><span>${label}${zone === "bench" ? ' <span class="bench-hint">（远见、奇迹和投资人可激活）</span>' : ""}</span></div>
      <div class="unit-pill-list" data-drop-zone="${zone}">
        ${units.length ? units.map((unit) => `
          <div class="unit-chip-wrap" data-drag-uid="${escapeHtml(unit.uid)}" data-drop-zone="${zone}">
            <button type="button" class="unit-chip ${uiState.selectedUid === unit.uid ? "is-selected" : ""}"
              data-action="select-unit" data-uid="${escapeHtml(unit.uid)}">
              <img src="${escapeHtml(unit.avatar)}" alt="" loading="lazy" draggable="false" onerror="this.style.display='none'" />
              <span>${escapeHtml(unit.displayName)}（${unit.qualityLabel}${unit.traitDisabled ? "·停" : ""}）</span>
            </button>
            <button type="button" class="chip-remove" data-action="remove-unit" data-uid="${escapeHtml(unit.uid)}"
              aria-label="移除${escapeHtml(unit.displayName)}" title="移除${escapeHtml(unit.displayName)}">×</button>
          </div>`).join("") : '<span class="strip-empty">拖入干员</span>'}
      </div>
    </div>`;
}

function openBattlefieldPicker(dialog) {
  dialog.querySelector(".battlefield-gallery").innerHTML = BATTLEFIELD_MAPS.map((map) => `
    <button type="button" class="battlefield-choice" data-action="pick-battlefield" data-map-id="${map.id}"
      aria-pressed="${map.id === getBattlefieldMap(appState.mapId)?.baseId}">
      <img src="./assets/battlefields/${map.preview}.svg" alt="" draggable="false">
      <span>${map.name}</span>
    </button>
  `).join("");
  dialog.querySelector(".battlefield-dialog-footer").innerHTML = `
    <button type="button" class="btn btn-sm" data-action="pick-battlefield" data-map-id=""
      aria-pressed="${!appState.mapId}">自定义棋盘</button>
  `;
  dialog.scrollTop = 0;
  dialog.showModal();
}

function renderBattlefieldTerrain(terrain) {
  if (terrain.elevated) return `<span class="high-tile" aria-hidden="true">${terrain.label}</span>`;
  if (terrain.mark) return `<span class="terrain-mark" aria-hidden="true">${terrain.mark}</span>`;
  return "";
}

function renderBattlefieldDevices(map) {
  return [...map.devices].map((tile) => {
    const terrain = BATTLEFIELD_TERRAIN[tile];
    if (!terrain.label) return '<div class="battlefield-device-slot" aria-hidden="true"></div>';
    return `<div class="battlefield-device-slot" role="img" aria-label="${terrain.label}" title="${terrain.label}">
      ${renderBattlefieldTerrain(terrain)}
    </div>`;
  }).join("");
}

function renderBoardAndLineupCard(sim, currentPreset) {
  const cols = sim.boardCols;
  const rows = sim.boardRows;
  const disabledSet = new Set(appState.disabledCells || []);
  const map = getBattlefieldMap(appState.mapId);
  const { targets, sources } = computeCellHighlights(sim, uiState.selectedUid);

  const cellMap = new Map();
  for (const u of sim.fieldUnits) {
    if (u.hasPos) cellMap.set(`${u.x},${u.y}`, u);
  }
  const unplacedBoardUnits = sim.units.filter((u) => u.zone === "board" && !u.hasPos);
  const isOverPop = sim.fieldUnits.length > sim.maxPopulation;
  let validCellCount = 0;

  const gridCellsHtml = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const key = `${x},${y}`;
      const isDisabled = disabledSet.has(key);
      if (!isDisabled) validCellCount += 1;
      const terrain = map && BATTLEFIELD_TERRAIN[map.tiles[y][x]];
      const terrainClass = terrain ? ` terrain-${terrain.kind}` : "";
      const terrainLabel = terrain ? `${terrain.label}，` : "";
      const terrainTitle = terrain ? `title="${terrain.label} · ${isDisabled ? "不可部署" : "可部署"}"` : "";
      const coordinate = map ? "" : `<span class="cell-coord">${x + 1},${y + 1}</span>`;
      const unit = cellMap.get(key);
      const isSel = unit && unit.uid === uiState.selectedUid;
      const isTargetHl = targets.has(key);
      const isSourceHl = sources.has(key);

      if (isDisabled) {
        if (terrain) {
          gridCellsHtml.push(terrain.kind === "void"
            ? '<div class="board-cell terrain-void" aria-hidden="true"></div>'
            : `<div class="board-cell${terrainClass} is-disabled-cell" role="img"
                aria-label="(${x + 1}, ${y + 1}) ${terrainLabel}不可部署" ${terrainTitle}></div>`);
        } else {
          gridCellsHtml.push(`
            <div class="board-cell is-disabled-cell" data-action="cell-click" data-x="${x}" data-y="${y}">
              ${coordinate}
              <span>${ICONS.block}</span>
              <span class="cell-empty-label">禁用地形</span>
              <button type="button" class="cell-hit" aria-label="(${x + 1}, ${y + 1}) 禁用地形" ${uiState.terrainEditMode ? "" : "disabled"}></button>
            </div>
          `);
        }
        continue;
      }

      if (!unit) {
        gridCellsHtml.push(`
          <div class="board-cell${terrainClass} ${isTargetHl ? "is-target-highlight" : ""}"
            data-action="cell-click" data-x="${x}" data-y="${y}"
            data-drop-cell="true" ${terrainTitle}>
            ${coordinate}
            ${terrain ? renderBattlefieldTerrain(terrain) : '<span class="cell-empty-label">空位</span>'}
            <button type="button" class="cell-hit"
              aria-label="(${x + 1}, ${y + 1}) ${terrainLabel}空位"></button>
          </div>
        `);
        continue;
      }

      const isStratTarget = appState.strategyTargetUid === unit.uid && sim.strategy?.stackMeta?.needsTarget;
      const bondNames = [...unit.bonds]
        .map((bid) => {
          const bName = getBond(bid)?.name || bid;
          return unit.isoBonds.has(bid) ? `${bName}·同` : bName;
        })
        .join(" / ");

      gridCellsHtml.push(`
        <div class="board-cell${terrainClass} is-occupied ${isSel ? "is-selected" : ""} ${
          !isSel && isTargetHl ? "is-target-highlight" : ""
        } ${!isSel && isSourceHl ? "is-source-highlight" : ""}"
          data-drag-uid="${escapeHtml(unit.uid)}" data-drop-cell="true"
          data-action="cell-click" data-x="${x}" data-y="${y}" data-uid="${escapeHtml(unit.uid)}" ${terrainTitle}>
          ${coordinate}
          ${terrain?.elevated ? renderBattlefieldTerrain(terrain) : ""}
          <button type="button" class="cell-hit" aria-pressed="${Boolean(isSel)}"
            aria-label="(${x + 1}, ${y + 1}) ${terrainLabel}${escapeHtml(unit.displayName)}"></button>
          <button type="button" class="facing-badge" draggable="false" data-action="rotate-unit" data-uid="${escapeHtml(unit.uid)}"
            title="当前朝${DIRECTIONS[unit.facing].label}（点击顺时针旋转朝向）" aria-label="旋转朝向">
            ${ICONS[unit.facing]}
          </button>
          <div class="avatar-wrap ${unit.battleQuality === "elite" ? "is-elite" : ""}">
            <span class="avatar-fallback" aria-hidden="true">${escapeHtml(unit.opName.slice(0, 1))}</span>
            <img class="avatar-img" src="${escapeHtml(unit.avatar)}" alt="" loading="lazy" draggable="false"
              onerror="this.style.display='none'" />
            ${unit.traitDisabled ? `<span class="status-tag-top">停特</span>` : isStratTarget ? `<span class="status-tag-top is-strategy">策略</span>` : ""}
            ${unit.isoBonds.size > 0 ? `<span class="status-tag-iso">同构</span>` : ""}
            <span class="quality-pill ${unit.battleQuality === "elite" ? "is-elite" : ""}">${
              unit.battleQuality === "elite" ? "精" : "普"
            }</span>
          </div>
          <div class="cell-unit-name">${escapeHtml(unit.displayName)}</div>
          <div class="cell-unit-sub" title="${escapeHtml(bondNames)}">${escapeHtml(bondNames || "无盟约")}</div>
        </div>
      `);
    }
  }

  const fieldCount = sim.fieldUnits.length;
  const benchCount = sim.benchUnits.length;
  const poolCount = fieldCount + benchCount;
  const maxFieldSlots = Math.min(validCellCount, sim.maxPopulation);
  const targetCount = Math.min(maxFieldSlots, poolCount);
  const extraCount = Math.max(0, poolCount - targetCount);
  const rosterExceeds = extraCount > MAX_ROSTER_EXTRA_UNITS;
  const rosterNoBench = benchCount === 0 && !isOverPop;
  const rosterBtnLabel = uiState.optPending
    ? "正在优选阵容…"
    : rosterExceeds
    ? `含整备区优选（超上限 ${poolCount}/${targetCount + MAX_ROSTER_EXTRA_UNITS}）`
    : benchCount > 0 || isOverPop
    ? `含整备区优选（${poolCount} 选 ${targetCount}）`
    : "含整备区优选阵容";

  return `
    <section class="surface-card board-card">
      <div class="card-header board-header">
        <div class="board-heading">
          <h2 class="card-title">阵容棋盘</h2>
          <div class="board-preset-actions">
            <button type="button" class="btn btn-sm btn-soft" id="save-lineup" data-action="save-lineup"
              aria-haspopup="dialog" aria-controls="preset-dialog">保存阵容</button>
            ${currentPreset?.id.startsWith("user-") ? `
              <button type="button" class="btn btn-sm btn-danger-soft" id="delete-preset" data-action="delete-preset"
                aria-haspopup="dialog" aria-controls="preset-dialog">删除预设</button>
            ` : ""}
          </div>
        </div>
        <p class="card-subtitle">从目录拖动干员头像到空格可直接部署。点击棋盘上的干员查看配置。</p>
      </div>

      ${
        sim.warnings.length
          ? `<div class="warn-banner">${sim.warnings.map((w) => escapeHtml(w)).join("；")}</div>`
          : ""
      }

      ${renderActiveCovenants(sim)}
      <div class="board-well">
        <div class="board-toolbar">
          <div class="board-map-controls">
            <button type="button" class="btn btn-sm" id="battlefield-map" data-action="open-battlefield-picker"
              aria-haspopup="dialog" aria-controls="battlefield-dialog">地图选择</button>
            ${map ? `<button type="button" class="btn btn-sm ${map.mirrored ? "btn-mint-soft" : ""}" data-action="mirror-map" aria-pressed="${map.mirrored}" title="左右翻转战场和阵容">左右镜像</button>` : ""}
            <span class="map-current">${map?.name || "自定义棋盘"}</span>
            ${map ? "" : `<div class="board-size-controls">
              ${renderStepper("inp-board-cols", "boardCols", cols, 2, 8, "棋盘列数", true)}
              <span aria-hidden="true">×</span>
              ${renderStepper("inp-board-rows", "boardRows", rows, 2, 8, "棋盘行数", true)}
            </div>`}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
            ${map ? "" : `<button type="button" class="btn btn-sm ${uiState.terrainEditMode ? "btn-danger-soft" : ""}"
              data-action="toggle-terrain-mode">
              ${ICONS.block}
              <span>${uiState.terrainEditMode ? "完成地形标记" : "标记禁用格"}</span>
            </button>`}
            <button type="button" class="btn btn-sm" data-action="undo-board"
              ${undoStack.length && !uiState.optPending ? "" : "disabled"}
              title="${undoStack.length ? "撤销上一步操作 (Ctrl/⌘+Z)" : "暂无可撤销的操作"}">
              ${ICONS.undo}
              <span>撤销</span>
            </button>
            <button type="button" class="btn btn-sm" data-action="clear-board">清空阵容</button>
          </div>
          <span class="pop-badge ${isOverPop ? "is-over" : ""}">在场 ${sim.fieldUnits.length} / ${sim.maxPopulation} 人</span>
        </div>

        <div class="${map ? "battlefield-frame" : ""}">
          <div class="board-scroll">
            <div class="board-grid${map ? " is-battlefield" : ""}" style="--board-columns: ${cols}">
              ${map ? renderBattlefieldDevices(map) : ""}
              ${gridCellsHtml.join("")}
            </div>
          </div>
          ${map ? `<ul class="battlefield-legend" aria-label="地形图例">
            <li><i class="terrain-ground"></i>地面</li>
            <li><i class="terrain-high"></i>高台</li>
            <li><i class="terrain-obstacle"></i>不可部署</li>
            <li><i class="terrain-goal"></i>蓝门</li>
            <li><i class="terrain-spawn"></i>红门</li>
          </ul>` : ""}
        </div>

        <p class="board-hint">
          点击格角箭头旋转朝向。绿色标记作用格，琥珀色标记增益来源。
        </p>
        ${renderUnitStrip("整备区", "bench", sim.benchUnits)}
        ${renderUnitStrip("待摆放干员", "board", unplacedBoardUnits)}
      </div>

      <div class="opt-panel">
        <div class="opt-actions">
          <button type="button" class="btn btn-soft btn-block" data-action="optimize-board"
            ${fieldCount === 0 || uiState.optPending ? "disabled" : ""}
            title="仅优化当前已在棋盘上的干员站位、朝向与策略目标">
            ${ICONS.optimize}
            <span>优化场上站位</span>
          </button>
          <button type="button" class="btn btn-primary btn-block" data-action="optimize-roster"
            ${poolCount === 0 || rosterNoBench || uiState.optPending ? "disabled" : ""}
            title="${
              rosterNoBench
                ? "整备区暂无备选干员，可直接优化场上站位"
                : rosterExceeds
                ? `场上与整备区共 ${poolCount} 人，最多支持超出人口上限 ${MAX_ROSTER_EXTRA_UNITS} 名备选`
                : `从场上与整备区共 ${poolCount} 人中选出最优 ${targetCount} 人上场并优化站位（不含待摆放干员）`
            }">
            ${ICONS.optimize}
            <span>${escapeHtml(rosterBtnLabel)}</span>
          </button>
        </div>
        ${uiState.optMessage ? `<div class="opt-feedback${uiState.optTone === "warn" ? " is-warn" : ""}">${escapeHtml(uiState.optMessage)}</div>` : ""}
      </div>

    </section>
  `;
}

function renderUnitInspector(sim) {
  const rawUnit = appState.units.find((u) => u.uid === uiState.selectedUid);
  const simUnit = sim.units.find((u) => u.uid === uiState.selectedUid);
  if (!rawUnit || !simUnit) return '<p class="inspector-empty">选择一名干员查看配置。</p>';

  const op = getOperator(rawUnit.opId);

  const curState = op.states[rawUnit.quality === "initial" ? "initial" : "elite"];
  const traitTexts = [...new Set(curState.traits.map((t) => t.text).filter(Boolean))];
  const convertibleBonds = GAME_DATA.bonds.filter((b) => BOND_GRANT_EQUIPS.has(b.id));
  const hasGrowthSaleTrait = simUnit.salePriceMeta.isGrowthTrait ||
    curState.traits.some((t) => t.effectType === "SERVER_SELF_SELL_PRICE_DELTA") ||
    rawUnit.salePrice != null;

  return `
    <div class="inspector-panel">
      <div class="inspector-top">
        <div class="inspector-identity">
          <div class="avatar-wrap ${simUnit.battleQuality === "elite" ? "is-elite" : ""}">
            <img class="avatar-img" src="${escapeHtml(simUnit.avatar)}" alt="" onerror="this.style.display='none'" />
          </div>
          <div>
            <div style="font-size:0.96875rem;font-weight:800;color:var(--ink-primary);">
              ${escapeHtml(simUnit.displayName)}
              ${renderDbReference("op", op.id, op.name, simUnit.battleQuality === "elite" ? "elite" : "normal")}
              <span style="font-size:0.78125rem;font-weight:600;color:var(--ink-secondary);margin-left:0.35rem;">
                ${op.tier}阶 · 售价 ${simUnit.salePrice} · 装备栏 ${curState.slots} 格 ${
                  simUnit.hasPos ? `· 坐标 (${simUnit.x + 1}, ${simUnit.y + 1})` : `· ${simUnit.zone === "bench" ? "整备区" : "未摆入网格"}`
                }
              </span>
            </div>
            <div style="font-size:0.78125rem;color:var(--ink-secondary);">
              当前盟约：${
                [...simUnit.bonds]
                  .map((bid) => `${getBond(bid)?.name || bid}${simUnit.isoBonds.has(bid) ? "(同构)" : ""}`)
                  .join("、") || "无"
              }
            </div>
          </div>
        </div>

        <div class="inspector-actions">
          <button type="button" class="btn btn-sm" data-action="duplicate-unit" data-uid="${escapeHtml(rawUnit.uid)}">
            ${ICONS.copy}
            <span>复制干员</span>
          </button>
          <button type="button" class="btn btn-sm btn-danger-soft" data-action="remove-unit" data-uid="${escapeHtml(rawUnit.uid)}">
            ${ICONS.trash}
            <span>移出</span>
          </button>
        </div>
      </div>

      <div class="inspector-controls">
        <div class="field inspector-quality">
          <span class="field-label">干员品质</span>
          <div class="segmented">
            <button type="button" class="${rawUnit.quality === "initial" ? "is-active" : ""}"
              data-action="set-unit-prop" data-uid="${escapeHtml(rawUnit.uid)}" data-prop="quality" data-val="initial">普通（初始）</button>
            <button type="button" class="${rawUnit.quality !== "initial" ? "is-active-amber" : ""}"
              data-action="set-unit-prop" data-uid="${escapeHtml(rawUnit.uid)}" data-prop="quality" data-val="elite">精锐（金色）</button>
          </div>
        </div>

        <div class="field inspector-facing">
          <span class="field-label">站位朝向</span>
          <div class="segmented">
            ${Object.entries(DIRECTIONS)
              .map(
                ([dirKey, info]) => `
                <button type="button" class="${simUnit.facing === dirKey ? "is-active" : ""}"
                  data-action="set-unit-prop" data-uid="${escapeHtml(rawUnit.uid)}" data-prop="facing" data-val="${dirKey}"
                  title="朝${info.label}">
                  ${info.arrow} ${info.label}
                </button>
              `
              )
              .join("")}
          </div>
        </div>

        <div class="field inspector-casts">
          <label class="field-label" for="inp-unit-casts">该干员单回合开技次数</label>
          ${renderNumberField("inp-unit-casts", "unitCasts", rawUnit.customEvents?.casts, 0, 999,
            "该干员单回合开技次数", false,
            appState.capJumpMode ? "留空则自动叠满，填写后按指定次数开技" : `留空沿用阵容（${sim.globalEvents.casts} 次）`)}
        </div>

        ${hasGrowthSaleTrait ? `
        <div class="field inspector-sale-price">
          <label class="field-label" for="inp-unit-sale-price">当前售出价格${
            simUnit.salePriceMeta.isGrowthTrait
              ? `（休整结束 +${simUnit.salePriceMeta.growthDelta}，至多 ${simUnit.salePriceMeta.maxSalePrice}）`
              : ""
          }</label>
          ${renderNumberField("inp-unit-sale-price", "unitSalePrice", rawUnit.salePrice, 0, 999,
            "当前售出价格", false,
            `留空按默认售价（${simUnit.defaultSalePrice}）`)}
        </div>` : ""}

        <div class="field">
          <span class="field-label">特质（停用仍计入盟约人数）</span>
          <div class="segmented">
            <button type="button" class="${!rawUnit.traitDisabled ? "is-active" : ""}"
              data-action="set-unit-prop" data-uid="${escapeHtml(rawUnit.uid)}" data-prop="traitDisabled" data-val="false">启用特质</button>
            <button type="button" class="${rawUnit.traitDisabled ? "is-active-amber" : ""}"
              data-action="set-unit-prop" data-uid="${escapeHtml(rawUnit.uid)}" data-prop="traitDisabled" data-val="true">停用特质</button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">所在区域</span>
          <div class="segmented">
            <button type="button" class="${rawUnit.zone !== "bench" ? "is-active" : ""}"
              data-action="set-unit-zone" data-uid="${escapeHtml(rawUnit.uid)}" data-zone="board">在场棋盘</button>
            <button type="button" class="${rawUnit.zone === "bench" ? "is-active" : ""}"
              data-action="set-unit-zone" data-uid="${escapeHtml(rawUnit.uid)}" data-zone="bench">整备区</button>
          </div>
        </div>
      </div>

      <div style="margin-top:0.75rem;">
        <div class="field-label">
          <span>变形同构 · 选择盟约装备对应信物</span>
          ${
            (rawUnit.equipment || []).length > 0
              ? `<button type="button" class="btn btn-sm" style="padding:0.1rem 0.45rem;font-size:0.72rem;"
                  data-action="clear-unit-equip" data-uid="${escapeHtml(rawUnit.uid)}">清空装备</button>`
              : ""
          }
        </div>
        <div class="iso-chip-grid">
          ${convertibleBonds
            .map((b) => {
              const isNative = simUnit.nativeBonds.has(b.id);
              const isConverted = simUnit.isoBonds.has(b.id);
              return `
                <button type="button"
                  class="iso-chip ${isNative ? "is-native" : isConverted ? "is-converted" : ""}"
                  ${isNative ? "disabled" : ""}
                  data-action="toggle-iso-bond" data-uid="${escapeHtml(rawUnit.uid)}" data-bond="${b.id}">
                  ${escapeHtml(b.name)}${isNative ? "·原生" : isConverted ? "·同构" : ""}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>

      <div style="margin-top:0.65rem;display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;">
        <span style="font-size:0.75rem;font-weight:600;color:var(--ink-secondary);">叠层辅助装备：</span>
        ${EXTRA_STACK_EQUIPS.map((item) => {
          const equipped = (rawUnit.equipment || []).includes(item.id);
          return `
            <span class="db-ref-pair">
              <button type="button" class="iso-chip ${equipped ? "is-converted" : ""}"
                data-action="toggle-extra-equip" data-uid="${escapeHtml(rawUnit.uid)}" data-equip="${item.id}">
                ${escapeHtml(item.label)}
              </button>
              ${renderDbEquipmentReference(getEquipment(item.id))}
            </span>
          `;
        }).join("")}
      </div>

      <div class="trait-preview-box">
        <strong>卫戍特质（${rawUnit.quality === "initial" ? "普通" : "精锐"}）：</strong>
        ${
          traitTexts.length > 0
            ? traitTexts.map((t) => escapeHtml(t)).join("；")
            : "无自带卫戍特质"
        }
        ${
          simUnit.equipment.length > 0
            ? `<div style="margin-top:0.3rem;color:var(--ink-emerald);font-weight:600;">已装备：${simUnit.equipment
                .map((e) => `<span class="db-ref-pair">${escapeHtml(e.name)} ${renderDbEquipmentReference(e)}</span>`)
                .join(" + ")}</div>`
            : ""
        }
      </div>
    </div>
  `;
}

function matchingOperators() {
  const q = uiState.pickerQuery.trim().toLowerCase();
  const roleFilter = uiState.pickerRole;
  const bondFilter = uiState.pickerBond;

  const filtered = GAME_DATA.operators.filter((op) => {
    if (bondFilter && !op.states.elite.bonds.includes(bondFilter)) return false;
    if (roleFilter === "boosters") {
      if (!op.roles.some((r) => ["special_grant", "special_extra", "cap_mult", "cap_add"].includes(r))) return false;
    } else if (roleFilter === "stackers") {
      if (op.roles.length === 1 && op.roles[0] === "member") return false;
    } else if (roleFilter === "battle") {
      if (!op.roles.some((r) => ["battle_trigger", "special_grant", "special_extra", "cap_mult", "cap_add"].includes(r)))
        return false;
    } else if (roleFilter === "prep") {
      if (!op.roles.some((r) => ["prep_gain", "convert"].includes(r))) return false;
    }

    if (q) {
      const inName = op.name.toLowerCase().includes(q);
      const inAlias = (op.aliases || []).some((a) => a.toLowerCase().includes(q));
      const inBond = op.states.elite.bonds.some((bid) => (getBond(bid)?.name || "").toLowerCase().includes(q));
      return inName || inAlias || inBond;
    }
    return true;
  });

  // Sort: core boosters first, then tier desc
  const roleWeight = (op) => {
    if (op.roles.includes("special_grant") || op.roles.includes("special_extra")) return 0;
    if (op.roles.includes("cap_mult") || op.roles.includes("cap_add")) return 1;
    if (op.roles.includes("battle_trigger")) return 2;
    if (op.roles.includes("prep_gain")) return 3;
    return 4;
  };
  filtered.sort((a, b) => roleWeight(a) - roleWeight(b) || b.tier - a.tier);

  return filtered;
}

function renderCatalogCards(filtered) {
  if (!filtered.length) return '<p class="catalog-empty">没有匹配的干员</p>';
  return filtered.map((op) => {
    const bondText = op.states.elite.bonds.map((bid) => getBond(bid)?.name || bid).join(" · ");
    return `
      <button type="button" class="op-card-btn"
        data-action="add-operator" data-op="${op.id}" data-drag-op="${op.id}"
        title="加入整备区：${escapeHtml(op.name)}">
        <span class="catalog-avatar">
          <span class="avatar-fallback" aria-hidden="true">${escapeHtml(op.name.slice(0, 1))}</span>
          <img src="${escapeHtml(op.avatar)}" alt="" loading="lazy" draggable="false" onerror="this.style.display='none'" />
        </span>
        <div class="op-card-info">
          <div class="op-card-name">${escapeHtml(op.name)} <span class="op-tier">${op.tier}阶</span></div>
          <div class="op-card-bonds">${escapeHtml(bondText || "无原生盟约")}</div>
        </div>
      </button>`;
  }).join("");
}

function renderOperatorPicker() {
  const filtered = matchingOperators();

  return `
    <section class="surface-card picker-panel" aria-labelledby="picker-title">
      <div class="section-bar picker-heading">
        <h2 class="section-title" id="picker-title">干员目录</h2>
        <span id="picker-count" class="picker-count">${filtered.length} 名干员</span>
      </div>
      <div class="picker-fields">
        ${renderSearchField("inp-op-search", "搜索干员名或简称", uiState.pickerQuery)}
        ${renderCustomSelect("sel-picker-bond", "按盟约筛选干员", uiState.pickerBond, [
          ["", "全部盟约"], ...GAME_DATA.bonds.map((b) => [b.id, b.name]),
        ], { search: true, change: "pickerBond" })}
      </div>
      <div class="picker-filters">
        ${[
          ["all", "全部干员"],
          ["stackers", "叠层与增幅"],
          ["boosters", "叠层增幅"],
          ["battle", "战斗叠层"],
          ["prep", "休整与招募"],
        ].map(([key, label]) => `
          <button type="button" class="filter-tab ${uiState.pickerRole === key ? "is-active" : ""}"
            aria-pressed="${uiState.pickerRole === key}" data-action="set-picker-role" data-role="${key}">${label}</button>`
        ).join("")}
      </div>
      <div class="op-catalog-grid" id="operator-catalog">
        ${renderCatalogCards(filtered)}
      </div>
    </section>
  `;
}

function updatePickerSearch(field, composing) {
  uiState.pickerQuery = field.value;
  field.closest(".search-field").querySelector("[data-clear-search]").hidden = !field.value;
  if (composing) return;
  const filtered = matchingOperators();
  const catalog = document.getElementById("operator-catalog");
  catalog.innerHTML = renderCatalogCards(filtered);
  catalog.scrollTop = 0;
  document.getElementById("picker-count").textContent = `${filtered.length} 名干员`;
}

function renderBondOverview(bondSummaries) {
  const gainingBonds = bondSummaries.filter((summary) => summary.totalGain > 0);
  if (!gainingBonds.length) {
    return '<div class="empty-ledger bond-overview">本回合暂无新增叠层。</div>';
  }
  return `
    <ul class="bond-overview" aria-label="本回合新增叠层的盟约">
      ${gainingBonds.map((summary) => `
        <li>
          <button type="button" class="bond-overview-row" data-action="pick-target-bond"
            data-bond="${summary.bondId}">
            <span class="covenant-emblem">
              <img src="./assets/covenants/${summary.bondId}.svg" alt="" width="23" height="23">
            </span>
            <span>${escapeHtml(summary.name)}</span>
            <strong class="bond-overview-gain">+${summary.totalGain} 层</strong>
          </button>
        </li>
      `).join("")}
    </ul>
  `;
}

function renderStackSegments({ initial, prepGain, battleGain }) {
  return `
    ${prepGain > 0 ? `<span class="bar-seg-prep" style="flex-grow:${prepGain}"></span>` : ""}
    ${battleGain > 0 ? `<span class="bar-seg-battle" style="flex-grow:${battleGain}"></span>` : ""}
    ${initial > 0 ? `<span class="bar-seg-initial" style="flex-grow:${initial}"></span>` : ""}`;
}

function describeStacks({ initial, battleGain, prepGain, cumulative }) {
  return `已有 ${initial} 层，战斗 +${battleGain}，休整 +${prepGain}，合计 ${cumulative} 层`;
}

function renderStackChart(bondSummaries, targetBondId) {
  const multiRound = uiState.chartMultiRound;
  const points = multiRound ? simulateTimeline(appState) : [];
  const maxBarTotal = Math.max(1, ...(multiRound ? points : bondSummaries).map((item) => item.cumulative));
  return `
    <section class="chart-section" aria-labelledby="stack-chart-title">
      <div class="section-bar chart-header">
        <div class="chart-heading">
          <h3 class="section-title" id="stack-chart-title">${multiRound ? "逐回合层数变化" : "本回合盟约层数"}</h3>
          <button type="button" id="stack-chart-mode" class="btn btn-sm chart-mode" data-action="toggle-chart-mode">
            ${multiRound ? "切换单回合视图" : "展开多回合成长"}
          </button>
        </div>
        <div class="chart-legend">
          <span><i class="legend-swatch bar-seg-initial"></i>已有</span>
          <span><i class="legend-swatch bar-seg-battle"></i>战斗</span>
          <span><i class="legend-swatch bar-seg-prep"></i>休整</span>
        </div>
      </div>
      <div class="chart-well">
        ${multiRound ? `
          <div class="bars-track">
            ${points.map((point) => {
              const height = Math.max(6, Math.round(point.cumulative / maxBarTotal * 76));
              const label = `第 ${point.round} 回合：${describeStacks(point)}`;
              return `
                <button type="button" id="chart-round-${point.round}" class="bar-col ${point.isCurrent ? "is-current" : ""}"
                  data-action="jump-round" data-round="${point.round}"
                  title="${label}" aria-label="${label}" ${point.isCurrent ? 'aria-current="true"' : ""}>
                  <span class="bar-val-top">${point.cumulative}</span>
                  <span class="bar-stack" style="height:${height}px;">${renderStackSegments(point)}</span>
                  <span class="bar-round-lbl">${point.round}</span>
                </button>`;
            }).join("")}
          </div>
          <p class="chart-note">从当前回合起推演，固定层数逐回合保留。</p>`
          : bondSummaries.length ? `
            <div class="covenant-chart">
              ${bondSummaries.map((summary) => {
                const selected = summary.bondId === targetBondId;
                const label = escapeHtml(`${summary.name}：${describeStacks(summary)}`);
                return `
                  <button type="button" id="chart-bond-${summary.bondId}" class="covenant-chart-row"
                    data-action="pick-target-bond" data-bond="${summary.bondId}" aria-pressed="${selected}"
                    title="${label}" aria-label="${label}">
                    <span class="covenant-chart-name">${escapeHtml(summary.name)}</span>
                    <span class="covenant-chart-track">
                      <span class="covenant-chart-stack" style="width:${summary.cumulative / maxBarTotal * 100}%;">
                        ${renderStackSegments(summary)}
                      </span>
                    </span>
                    <span class="covenant-chart-total">${summary.cumulative}</span>
                  </button>`;
              }).join("")}
            </div>`
            : '<p class="chart-note">本回合暂无已激活或新增层数的盟约。</p>'}
      </div>
    </section>`;
}

function renderSingleBondResult(sim, targetBondId, bondSummaries, breakdownRows) {
  const targetSummary = sim.summaryByBond[targetBondId];
  const chartBonds = bondSummaries.filter((summary) => summary.active || summary.totalGain > 0);
  const pillBonds = chartBonds.includes(targetSummary) ? chartBonds : [targetSummary, ...chartBonds];

  return `
      <div class="hero-number-row">
        <span class="hero-plus-num ${!targetSummary.active && targetSummary.totalGain === 0 ? "is-inactive" : ""}">
          +${targetSummary.totalGain}
        </span>
        <span class="hero-unit">层</span>
      </div>

      <div class="activation-line ${!targetSummary.active ? "is-warn" : ""}">
        <span>
          「${escapeHtml(targetSummary.name)}」${targetSummary.active ? "已激活" : "未激活"} ·
          ${targetSummary.activationCount}/${targetSummary.minimum} 人
          ${targetSummary.hasIsoContributor ? "（含变形同构转职）" : ""}
        </span>
        ${renderDbReference("bond", targetBondId, targetSummary.name)}
        ${
          !targetSummary.active
            ? `<button type="button" class="btn btn-sm btn-soft" data-action="force-activate-bonds">强制全部激活</button>`
            : sim.maxRequiredCasts > 0
            ? `<span style="font-size:0.78125rem;color:var(--ink-emerald);">叠满技能特质需开技 ${sim.maxRequiredCasts} 次</span>`
            : ""
        }
      </div>

      <div class="stat-trio">
        <div class="stat-cell">
          <div class="stat-label">战斗叠层${targetSummary.battleTemp > 0 ? ` (含临时${targetSummary.battleTemp})` : ""}</div>
          <div class="stat-val">+${targetSummary.battleGain}</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">休整叠层</div>
          <div class="stat-val">+${targetSummary.prepGain}</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">本回合结束累计</div>
          <div class="stat-val">${targetSummary.cumulative}</div>
        </div>
      </div>

      <div class="bond-pills-row" role="group" aria-label="激活与产出盟约切换">
        ${pillBonds.map((summary) => `
          <button type="button" class="bond-pill ${summary.bondId === targetBondId ? "is-selected" : ""}"
            aria-pressed="${summary.bondId === targetBondId}" data-action="pick-target-bond" data-bond="${summary.bondId}">
            ${escapeHtml(summary.name)} +${summary.totalGain}${summary.hasIsoContributor ? ` <span class="iso-dot">· 同构</span>` : ""}
          </button>`).join("")}
      </div>

      ${renderStackChart(chartBonds, targetBondId)}

      <div class="ledger-section">
        <div class="section-bar">
          <h3 class="section-title">本回合明细</h3>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span style="font-size:0.78125rem;color:var(--ink-secondary);font-weight:600;">
              ${appState.capJumpMode ? "默认满足全部叠层条件" : `阵容默认开技 ${sim.globalEvents.casts} 次`}
            </span>
            <button type="button" class="btn btn-sm" style="padding:0.15rem 0.45rem;font-size:0.72rem;"
              data-action="toggle-amiya-merge">
              ${uiState.mergeAmiyaRows ? "拆分阿米娅明细" : "合并阿米娅明细"}
            </button>
          </div>
        </div>

        ${
          breakdownRows.length > 0
            ? `
            <div class="ledger-list">
              ${breakdownRows
                .map((row) => {
                  const targetDiff =
                    row.receiverName && row.receiverName !== row.actorName ? ` → ${row.receiverName}` : "";
                  return `
                    <div class="ledger-item">
                      <div class="ledger-main">
                        <div class="ledger-title">
                          ${escapeHtml(row.actorName)}（${escapeHtml(row.actorQuality)}） · ${escapeHtml(
                            row.stageLabel + targetDiff
                          )}
                        </div>
                        <div class="ledger-formula">${escapeHtml(row.formulaText)}</div>
                      </div>
                      <div class="ledger-gain ${row.phase === "prep" ? "is-prep" : ""}">
                        +${row.totalGain}
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `
            : `
            <div class="empty-ledger">
              ${
                !targetSummary.active
                  ? `上阵 ${targetSummary.minimum} 名不同的「${escapeHtml(targetSummary.name)}」干员即可激活盟约，也可通过变形同构补足。`
                  : `本回合尚未获得「${escapeHtml(targetSummary.name)}」叠层，可检查干员的朝向与触发次数。`
              }
            </div>
          `
        }
      </div>
  `;
}

function rankBondSummaries(sim) {
  return STACKABLE_BONDS.map(({ id }) => sim.summaryByBond[id])
    .sort((a, b) => b.totalGain - a.totalGain || Number(b.active) - Number(a.active));
}

function renderResultCard(sim, bondSummaries) {
  const { targetBond } = appState;
  const { showAllBonds } = uiState;
  const bondOptions = [["all", "全部"], ...bondSummaries.map((summary) => {
    const tag = summary.totalGain > 0 ? ` · +${summary.totalGain}` : summary.active ? " · 已激活" : "";
    return [summary.bondId, summary.name + tag];
  })];
  const breakdownRows = showAllBonds ? [] : getBondLedgerBreakdown(sim, targetBond, uiState.mergeAmiyaRows);
  const primaryReceiver = showAllBonds ? "" : (
    breakdownRows.find((row) => !row.isAmiyaExtra)?.receiverName ||
    sim.fieldUnits.find((unit) => unit.bonds.has(targetBond))?.displayName ||
    sim.strategy?.name || "自定义阵容"
  );
  return `
    <section class="surface-card" aria-label="本回合叠层计算结果">
      <div class="result-top-row">
        <div>
          <div class="round-context-tag">第 ${sim.round} 回合${primaryReceiver ? ` · ${escapeHtml(primaryReceiver)}` : ""}</div>
          <h2 class="hero-heading">本回合新增</h2>
        </div>

        <div class="bond-selector-box">
          <label class="field-label" for="sel-target-bond" style="margin-bottom:0.25rem;">计算盟约</label>
          ${renderCustomSelect("sel-target-bond", "计算盟约", showAllBonds ? "all" : targetBond,
            bondOptions, { search: true, change: "targetBond" })}
        </div>
      </div>
      ${showAllBonds
        ? renderBondOverview(bondSummaries)
        : renderSingleBondResult(sim, targetBond, bondSummaries, breakdownRows)}
    </section>
  `;
}

function selectResultBond(bondId) {
  uiState.showAllBonds = bondId === "all";
  if (!uiState.showAllBonds && appState.targetBond !== bondId) {
    appState.targetBond = bondId;
    uiState.optMessage = "";
    saveState();
  }
  renderApp();
}
function renderApp(preserveInputDraft = false) {
  const root = document.getElementById("app-interface");
  if (!root) return;

  closeCustomSelect();
  const active = document.activeElement;
  const activeId = active?.id || "";
  const selection = active instanceof HTMLInputElement && active.selectionStart !== null
    ? [active.selectionStart, active.selectionEnd, active.selectionDirection] : null;
  const draft = preserveInputDraft && active?.matches("[data-number]") ? active.value : null;
  const catalogScroll = document.getElementById("operator-catalog")?.scrollTop || 0;
  const boardScroll = root.querySelector(".board-scroll")?.scrollLeft || 0;
  const inspector = root.querySelector(".col-inspector");
  const inspectorScroll = inspector?.dataset.uid === uiState.selectedUid ? inspector.scrollTop : 0;

  let sim = simulateRound(appState);
  let bondSummaries = rankBondSummaries(sim);
  if (uiState.needsDefaultBond) {
    uiState.needsDefaultBond = false;
    const defaultBond = bondSummaries[0].bondId;
    if (appState.targetBond !== defaultBond) {
      appState.targetBond = defaultBond;
      sim = simulateRound(appState);
      bondSummaries = rankBondSummaries(sim);
    }
    saveState({ recordUndo: false });
  }
  const preset = findPreset(uiState.activePresetId);
  const currentPreset = preset && presetMatches(preset, appState) ? preset : null;
  if (uiState.selectedUid && !appState.units.some((u) => u.uid === uiState.selectedUid)) {
    uiState.selectedUid = "";
  }

  root.innerHTML = `
    ${renderSessionBanner()}
    <main class="app-shell">
      ${renderSimControlsCard(sim, currentPreset)}
      ${renderBoardAndLineupCard(sim, currentPreset)}
      <aside class="surface-card col-inspector" aria-labelledby="inspector-title" data-uid="${escapeHtml(uiState.selectedUid)}">
        <div class="card-header"><h2 class="card-title" id="inspector-title">干员配置</h2></div>
        ${renderUnitInspector(sim)}
      </aside>
      ${renderOperatorPicker()}
      <aside class="col-results">
        ${renderResultCard(sim, bondSummaries)}
      </aside>
    </main>
  `;

  phoneView.board(renderApp, moveOrSwapUnit, sim.round);
  document.getElementById("operator-catalog").scrollTop = catalogScroll;
  root.querySelector(".board-scroll").scrollLeft = boardScroll;
  root.querySelector(".col-inspector").scrollTop = inspectorScroll;
  const notice = document.getElementById("app-notice");
  const noticeMarkup = renderNotice();
  if (notice.dataset.message !== noticeMarkup) {
    notice.innerHTML = noticeMarkup;
    notice.dataset.message = noticeMarkup;
  }
  const restored = activeId && document.getElementById(activeId);
  if (restored) {
    if (draft !== null) restored.value = draft;
    restored.focus({ preventScroll: true });
    if (selection) restored.setSelectionRange(...selection);
  }
}

function commitNumber(field, rawValue, preserveDraft = false) {
  const key = field.dataset.number;
  const previous = field.hasAttribute("aria-valuenow") ? Number(field.getAttribute("aria-valuenow")) : null;
  const nullableKey = key === "unitCasts" || key === "unitSalePrice";
  const value = nullableKey && String(rawValue).trim() === "" ? null :
    clampInteger(rawValue, Number(field.dataset.min), Number(field.dataset.max), previous);
  const clamped = typeof rawValue === "string" && rawValue.trim() && Number.isFinite(Number(rawValue)) && Number(rawValue) !== value;
  if (value === previous) {
    if (clamped) field.value = String(value);
    return;
  }

  if (key === "unitCasts") {
    const unit = appState.units.find((u) => u.uid === uiState.selectedUid);
    if (unit) {
      if (value === null) delete unit.customEvents.casts;
      else unit.customEvents.casts = value;
    }
  } else if (key === "unitSalePrice") {
    const unit = appState.units.find((u) => u.uid === uiState.selectedUid);
    if (unit) {
      if (value === null) delete unit.salePrice;
      else unit.salePrice = value;
    }
  } else if (key.startsWith("initialStacks-")) {
    appState.initialStacks[key.slice("initialStacks-".length)] = value;
  } else if (["round", "maxPopulation", "boardCols", "boardRows"].includes(key)) appState[key] = value;
  else appState.globalEvents[key] = value;

  uiState.optMessage = "";
  saveState();
  renderApp(preserveDraft && !clamped);
}

function bindBoardDrag(root) {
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
    const swap = Boolean(target.dataset.dragUid);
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

  function dropCell(element) {
    const cell = element?.closest?.("[data-drop-cell], [data-drop-zone]");
    if (source?.dataset.dragOp && (!cell?.dataset.dropCell || cell.dataset.dragUid)) return null;
    if (source?.dataset.dropZone && source.dataset.dropZone === cell?.dataset.dropZone) return null;
    return source && source.isConnected && cell && cell !== source ? cell : null;
  }

  function scrollTowardBoard() {
    if (!source?.isConnected || !pointer) return;
    const { x, y } = pointer;
    const edge = 72;
    const offset = Math.max(0, y - (window.innerHeight - edge)) - Math.max(0, edge - y);
    if (offset) {
      window.scrollBy(0, Math.max(-24, Math.min(24, offset / 3)));
      highlight(dropCell(document.elementFromPoint(x, y)));
    }
    scrollFrame = window.requestAnimationFrame(scrollTowardBoard);
  }

  function moveTo(cell) {
    const uid = source?.dataset.dragUid;
    const opId = source?.dataset.dragOp;
    endDrag();
    if (!cell) return;
    if (opId) addOperatorToLineup(opId, { x: Number(cell.dataset.x), y: Number(cell.dataset.y) });
    else if (cell.dataset.dropCell) moveOrSwapUnit(uid, "board", Number(cell.dataset.x), Number(cell.dataset.y));
    else moveOrSwapUnit(uid, cell.dataset.dropZone, null, null, cell.dataset.dragUid);
  }

  root.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    if (event.target.closest(".facing-badge, .chip-remove, .db-ref-link") || uiState.terrainEditMode) return;
    const cell = event.target.closest("[data-drag-uid], [data-drag-op]");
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
    if (source) highlight(dropCell(document.elementFromPoint(event.clientX, event.clientY)));
  });
  window.addEventListener("pointerup", (event) => {
    if (pointer?.id === event.pointerId) moveTo(dropCell(document.elementFromPoint(event.clientX, event.clientY)));
  });
  window.addEventListener("pointercancel", (event) => {
    if (pointer?.id === event.pointerId) endDrag();
  });
}

function bindPresetDialog(dialog) {
  const form = dialog.querySelector("form");
  const title = document.getElementById("preset-dialog-title");
  const field = document.getElementById("preset-name-field");
  const nameInput = document.getElementById("preset-name");
  const message = document.getElementById("preset-delete-message");
  const error = document.getElementById("preset-error");
  const cancel = document.getElementById("preset-cancel");
  const submit = document.getElementById("preset-submit");
  let deleting = null;

  cancel.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    const trigger = deleting && document.getElementById("delete-preset");
    (trigger || document.getElementById("save-lineup")).focus({ preventScroll: true });
  });
  nameInput.addEventListener("input", () => {
    error.textContent = "";
    nameInput.removeAttribute("aria-invalid");
  });

  function rejectName(text) {
    error.textContent = text;
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!deleting && !name) {
      rejectName("请输入阵容预设名。");
      return;
    }
    try {
      const storage = window.localStorage;
      const presets = readSavedPresets(storage);
      if (deleting) {
        const remaining = presets.filter(({ id }) => id !== deleting.id);
        writeSavedPresets(storage, remaining);
        savedPresets = remaining;
        uiState.activePresetId = "";
        uiState.toast = `已删除预设「${deleting.name}」。`;
      } else {
        if (presets.some((preset) => preset.name === name)) {
          rejectName("已有同名预设，请换一个名称。");
          return;
        }
        const id = `user-${crypto.getRandomValues(new Uint32Array(4)).join("-")}`;
        const preset = { id, name, state: normalizeState(appState) };
        const updated = [preset, ...presets];
        writeSavedPresets(storage, updated);
        savedPresets = updated;
        uiState.activePresetId = id;
        uiState.toast = `已保存预设「${name}」。`;
      }
    } catch (_) {
      error.textContent = deleting ? "无法删除预设，请重试。" : "无法写入浏览器存储，请重试。";
      return;
    }
    saveState();
    dialog.close();
    renderApp();
  });

  return (preset = null) => {
    deleting = preset;
    title.textContent = deleting ? "删除预设" : "保存阵容";
    field.hidden = Boolean(deleting);
    nameInput.value = "";
    nameInput.removeAttribute("aria-invalid");
    message.hidden = !deleting;
    message.textContent = deleting ? `确认删除「${preset.name}」？棋盘上的阵容会保留。` : "";
    error.textContent = "";
    submit.textContent = deleting ? "确认删除" : "确认保存";
    submit.classList.toggle("btn-danger-soft", Boolean(deleting));
    submit.classList.toggle("btn-primary", !deleting);
    dialog.showModal();
    (deleting ? cancel : nameInput).focus();
  };
}



function bindEvents() {
  const root = document.getElementById("app");
  if (!root) return;
  const battlefieldDialog = document.getElementById("battlefield-dialog");
  const presetDialog = document.getElementById("preset-dialog");
  const openPresetDialog = bindPresetDialog(presetDialog);

  bindBoardDrag(root);
  bindCustomSelects(root, (key, value) => {
    if (key === "targetBond") {
      selectResultBond(value);
      return;
    }
    if (key === "pickerBond") {
      uiState.pickerBond = value;
      renderApp();
      document.getElementById("operator-catalog").scrollTop = 0;
      return;
    }
    if (key === "includePrep") appState.globalEvents[key] = value === "true";
    else if (Object.prototype.hasOwnProperty.call(appState.rules, key)) appState.rules[key] = value;
    else if (key === "capJumpMode") appState[key] = value === "true";
    else appState[key] = value;
    uiState.optMessage = "";
    saveState();
    renderApp();
  });

  root.addEventListener("input", (event) => {
    const field = event.target;
    if (field.id === "inp-op-search") updatePickerSearch(field, event.isComposing);
    if (field.matches("[data-number]") && !event.isComposing) commitNumber(field, field.value, true);
  });
  root.addEventListener("compositionend", (event) => {
    const field = event.target;
    if (field.id === "inp-op-search") updatePickerSearch(field, false);
    if (field.matches("[data-number]")) commitNumber(field, field.value, true);
  });
  root.addEventListener("focusout", (event) => {
    if (event.target.matches("[data-number]")) event.target.value = event.target.defaultValue;
  });

  root.addEventListener("click", (e) => {
    const reference = e.target.closest("[data-db-ref]");
    if (reference) {
      void openDbReference(reference);
      return;
    }
    if (e.target === battlefieldDialog) battlefieldDialog.close();
    if (e.target.closest("[data-clear-search]")) {
      const field = document.getElementById("inp-op-search");
      field.value = "";
      field.focus();
      updatePickerSearch(field, false);
      return;
    }
    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.getAttribute("data-action");


    if (action === "save-lineup") {
      openPresetDialog();
      return;
    }
    if (action === "delete-preset") {
      const preset = savedPresets.find(({ id }) => id === uiState.activePresetId);
      if (preset && presetMatches(preset, appState)) openPresetDialog(preset);
      return;
    }
    if (action === "open-battlefield-picker") {
      openBattlefieldPicker(battlefieldDialog);
      return;
    }
    if (action === "close-battlefield-picker") {
      battlefieldDialog.close();
      return;
    }
    if (action === "mirror-map") {
      mirrorBattlefield(appState);
      resetBoardSelection(uiState.selectedUid);
      saveState();
      renderApp();
      return;
    }
    if (action === "pick-battlefield") {
      battlefieldDialog.close();
      const id = actionEl.dataset.mapId;
      if (id !== appState.mapId) {
        appState.mapId = id;
        appState.disabledCells = [];
        if (!id) {
          appState.boardCols = 3;
          appState.boardRows = 3;
        }
        resetBoardSelection(uiState.selectedUid);
        saveState();
        renderApp();
        root.querySelector(".board-scroll").scrollLeft = 0;
      }
      document.getElementById("battlefield-map").focus({ preventScroll: true });
      return;
    }

    if (action === "load-preset") {
      if (phoneView.panel) phoneView.close();
      const preset = findPreset(actionEl.dataset.preset);
      if (preset) {
        appState = normalizeState(preset.state);
        resetBoardSelection(appState.units[3]?.uid || appState.units[0]?.uid || "");
        uiState.activePresetId = preset.id;
        uiState.showAllBonds = false;
        uiState.needsDefaultBond = true;
        uiState.toast = `已载入「${preset.name}」。`;
        saveState();
        renderApp();
      }
      return;
    }

    if (action === "rotate-unit") {
      e.stopPropagation();
      const uid = actionEl.getAttribute("data-uid");
      const u = appState.units.find((x) => x.uid === uid);
      if (u) {
        u.facing = CLOCKWISE_NEXT[u.facing] || "right";
        uiState.selectedUid = uid;
        uiState.optMessage = "";
        saveState();
        renderApp();
      }
      return;
    }

    if (action === "undo-board") {
      undoLastChange();
      return;
    }

    if (action === "new-empty-board" || action === "clear-board") {
      appState.units = [];
      if (action === "new-empty-board") {
        appState.capJumpMode = true;
        appState.mapId = "";
        appState.boardCols = 3;
        appState.boardRows = 3;
        appState.disabledCells = [];
        appState.initialStacks = {};
        const { casts, includePrep, includeNextPrepConvert } = appState.globalEvents;
        appState.globalEvents = { casts, includePrep, includeNextPrepConvert };
      }
      resetBoardSelection();
      uiState.activePresetId = "";
      uiState.toast = action === "new-empty-board" ? "已新建空白棋盘。" : "已清空阵容。";
      saveState();
      renderApp();
      return;
    }

    if (action === "step-number") {
      const field = document.getElementById(actionEl.dataset.field);
      commitNumber(field, Number(field.getAttribute("aria-valuenow")) + Number(actionEl.dataset.delta));
      return;
    }

    if (action === "toggle-disclosure") {
      const disclosure = actionEl.closest("[data-disclosure]");
      const key = `${disclosure.dataset.disclosure}Open`;
      const open = !uiState[key];
      uiState[key] = open;
      disclosure.dataset.open = open;
      actionEl.setAttribute("aria-expanded", open);
      document.getElementById(actionEl.getAttribute("aria-controls")).inert = !open;
      return;
    }

    if (action === "share-config") {
      void copyShareLink();
      return;
    }
    if (action === "save-shared-config" || action === "return-local-config") {
      finishSharedSession(action === "save-shared-config");
      return;
    }
    if (action === "dismiss-toast") {
      uiState.toast = "";
      uiState.manualShareUrl = "";
      renderApp();
      return;
    }

    if (action === "toggle-terrain-mode") {
      uiState.terrainEditMode = !uiState.terrainEditMode;
      renderApp();
      return;
    }

    if (action === "cell-click") {
      const x = Number(actionEl.getAttribute("data-x"));
      const y = Number(actionEl.getAttribute("data-y"));
      const key = `${x},${y}`;

      if (uiState.terrainEditMode) {
        const list = new Set(appState.disabledCells || []);
        if (list.has(key)) {
          list.delete(key);
        } else {
          list.add(key);
          // Unplace any unit standing on this newly disabled cell
          for (const u of appState.units) {
            if (u.zone !== "bench" && u.x === x && u.y === y) {
              u.x = null;
              u.y = null;
            }
          }
        }
        appState.disabledCells = [...list];
        saveState();
        renderApp();
        return;
      }

      if (!isUsableCell(x, y)) return;
      if (phoneView.tapCell(actionEl, x, y, moveOrSwapUnit)) return;
      uiState.selectedUid = actionEl.dataset.uid || "";
      renderApp();
      document.querySelector(`.board-cell[data-x="${x}"][data-y="${y}"] .cell-hit`)?.focus({ preventScroll: true });
      return;
    }

    if (action === "select-unit") {
      uiState.selectedUid = actionEl.dataset.uid || "";
      renderApp();
      return;
    }

    if (action === "duplicate-unit") {
      const uid = actionEl.getAttribute("data-uid");
      const src = appState.units.find((u) => u.uid === uid);
      if (src) {
        const free = findFirstFreeCell(
          Number(appState.boardCols) || 3,
          Number(appState.boardRows) || 3,
          new Set(appState.disabledCells || []),
          appState.units
        );
        const copy = deepClone(src);
        copy.uid = nextUid();
        if (copy.zone === "board") {
          copy.x = free.x;
          copy.y = free.y;
        }
        appState.units.push(copy);
        uiState.selectedUid = copy.uid;
        uiState.optMessage = "";
        saveState();
        renderApp();
      }
      return;
    }

    if (action === "remove-unit") {
      const uid = actionEl.getAttribute("data-uid");
      appState.units = appState.units.filter((u) => u.uid !== uid);
      if (appState.strategyTargetUid === uid) appState.strategyTargetUid = "";
      if (uiState.selectedUid === uid) uiState.selectedUid = appState.units[0]?.uid || "";
      uiState.optMessage = "";
      saveState();
      renderApp();
      return;
    }

    if (action === "set-unit-prop") {
      const uid = actionEl.getAttribute("data-uid");
      const prop = actionEl.getAttribute("data-prop");
      const val = actionEl.getAttribute("data-val");
      const u = appState.units.find((x) => x.uid === uid);
      if (u) {
        if (prop === "traitDisabled") u.traitDisabled = val === "true";
        else u[prop] = val;
        uiState.optMessage = "";
        saveState();
        renderApp();
      }
      return;
    }

    if (action === "set-unit-zone") {
      const uid = actionEl.getAttribute("data-uid");
      const zone = actionEl.getAttribute("data-zone");
      const u = appState.units.find((x) => x.uid === uid);
      if (u && u.zone !== zone) {
        u.zone = zone;
        if (zone === "bench") {
          u.x = null;
          u.y = null;
        } else {
          const free = findFirstFreeCell(
            Number(appState.boardCols) || 3,
            Number(appState.boardRows) || 3,
            new Set(appState.disabledCells || []),
            appState.units
          );
          u.x = free.x;
          u.y = free.y;
        }
        uiState.optMessage = "";
        saveState();
        renderApp();
      }
      return;
    }

    if (action === "toggle-iso-bond") {
      const uid = actionEl.getAttribute("data-uid");
      const bid = actionEl.getAttribute("data-bond");
      const u = appState.units.find((x) => x.uid === uid);
      if (u) {
        u.equipment = toggleUnitIsomorphismBond(u, bid);
        uiState.optMessage = "";
        saveState();
        renderApp();
      }
      return;
    }

    if (action === "toggle-extra-equip") {
      const uid = actionEl.getAttribute("data-uid");
      const eqId = actionEl.getAttribute("data-equip");
      const u = appState.units.find((x) => x.uid === uid);
      if (u) {
        const op = getOperator(u.opId);
        const maxSlots = op?.states[u.quality || "elite"]?.slots || 2;
        const cur = [...(u.equipment || [])];
        const idx = cur.indexOf(eqId);
        if (idx >= 0) {
          cur.splice(idx, 1);
        } else if (cur.length < maxSlots) {
          cur.push(eqId);
        } else {
          cur[cur.length - 1] = eqId;
        }
        u.equipment = cur;
        uiState.optMessage = "";
        saveState();
        renderApp();
      }
      return;
    }

    if (action === "clear-unit-equip") {
      const uid = actionEl.getAttribute("data-uid");
      const u = appState.units.find((x) => x.uid === uid);
      if (u) {
        u.equipment = [];
        saveState();
        renderApp();
      }
      return;
    }

    if (action === "set-picker-role") {
      uiState.pickerRole = actionEl.getAttribute("data-role") || "all";
      renderApp();
      document.getElementById("operator-catalog").scrollTop = 0;
      return;
    }

    if (action === "add-operator") {
      const cell = phoneView.cell;
      if (phoneView.panel) phoneView.close();
      addOperatorToLineup(actionEl.dataset.op, cell);
      return;
    }

    if (action === "pick-target-bond") {
      selectResultBond(actionEl.dataset.bond);
      document.getElementById("sel-target-bond").focus({ preventScroll: true });
      return;
    }

    if (action === "force-activate-bonds") {
      appState.bondActivationMode = "force_active";
      saveState();
      renderApp();
      return;
    }

    if (action === "toggle-chart-mode") {
      uiState.chartMultiRound = !uiState.chartMultiRound;
      renderApp();
      return;
    }

    if (action === "jump-round") {
      appState.round = Number(actionEl.getAttribute("data-round")) || appState.round;
      saveState();
      renderApp();
      return;
    }

    if (action === "toggle-amiya-merge") {
      uiState.mergeAmiyaRows = !uiState.mergeAmiyaRows;
      renderApp();
      return;
    }

    if (action === "optimize-board") {
      if (uiState.optPending) return;
      const bName = getBond(appState.targetBond)?.name || "当前盟约";
      const result = optimizeBoardLayout(appState, { placedOnly: true });
      uiState.optTone = "ok";
      if (result.improved) {
        appState = result.state;
        uiState.optMessage = `场上最优：第 ${appState.round} 回合「${bName}」可获得 +${result.afterGain} 层，比原站位多 ${result.delta} 层。`;
        saveState();
      } else {
        uiState.optMessage = `场上最优：第 ${appState.round} 回合「${bName}」可获得 +${result.afterGain} 层。当前场上站位与朝向已保留。`;
      }
      renderApp();
      return;
    }

    if (action === "optimize-roster") {
      if (uiState.optPending) return;
      const meta = getRosterOptimizationMeta(appState, MAX_ROSTER_EXTRA_UNITS);
      if (meta.exceedsLimit) {
        const maxPool = meta.targetCount + meta.maxExtra;
        const overflow = meta.poolCount - maxPool;
        uiState.optTone = "warn";
        uiState.optMessage = `当前场上与整备区共 ${meta.poolCount} 人，超出 ${meta.targetCount} 人口优选上限（最多多出 ${meta.maxExtra} 名备选，即 ${maxPool} 人），不予计算。请先将 ${overflow} 名干员拖至待摆放区或移除后再试。`;
        renderApp();
        return;
      }
      if (meta.benchIndices.length === 0 && !meta.isOverPop) {
        uiState.optTone = "warn";
        uiState.optMessage = "整备区暂无备选干员，可直接点击「优化场上站位」。";
        renderApp();
        return;
      }

      const bName = getBond(appState.targetBond)?.name || "当前盟约";
      const sourceState = appState;
      const snapshotState = deepClone(sourceState);
      uiState.optPending = true;
      uiState.optTone = "ok";
      uiState.optMessage = `正在从场上与整备区（${meta.poolCount} 选 ${meta.targetCount}）优选最优阵容…`;
      renderApp();

      window.setTimeout(() => {
        uiState.optPending = false;
        if (appState !== sourceState) {
          renderApp();
          return;
        }
        const result = optimizeRosterLayout(snapshotState, { maxExtra: MAX_ROSTER_EXTRA_UNITS });
        if (result.status === "too_many") {
          const maxPool = result.targetCount + result.maxExtra;
          uiState.optTone = "warn";
          uiState.optMessage = `当前场上与整备区共 ${result.poolCount} 人，超出优选上限（${maxPool} 人），不予计算。`;
        } else if (result.improved) {
          appState = result.state;
          uiState.optTone = "ok";
          const swaps = [];
          if (result.movedToBoard.length) swaps.push(`上场：${result.movedToBoard.join("、")}`);
          if (result.movedToBench.length) swaps.push(`移入整备区：${result.movedToBench.join("、")}`);
          const swapNote = swaps.length ? `（${swaps.join("；")}）` : "";
          if (result.fixedOverPop) {
            uiState.optMessage = `已按人口上限从 ${result.poolCount} 人中优选 ${result.targetCount} 人上场${swapNote}。第 ${appState.round} 回合「${bName}」可获得 +${result.afterGain} 层。`;
          } else {
            uiState.optMessage = `已从 ${result.poolCount} 人中优选 ${result.targetCount} 人上场${swapNote}。第 ${appState.round} 回合「${bName}」可获得 +${result.afterGain} 层，比原阵容多 ${result.delta} 层。`;
          }
          saveState();
        } else {
          uiState.optTone = "ok";
          uiState.optMessage = `已评估 ${result.poolCount} 选 ${result.targetCount} 共 ${result.evaluatedCombinations} 种组合：第 ${appState.round} 回合「${bName}」保持 +${result.afterGain} 层，保留当前阵容。`;
        }
        renderApp();
      }, 0);
      return;
    }

    if (action === "export-json") {
      const blob = new Blob([JSON.stringify(configEnvelope(appState), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `stronghold-stack-r${appState.round}-${appState.targetBond}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 0);
      uiState.toast = "已导出配置。";
      renderApp();
      return;
    }

    if (action === "import-json") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "application/json,.json";
      input.addEventListener("change", async () => {
        const file = input.files?.[0];
        if (!file) return;
        const importingToken = sharedToken;
        try {
          const state = readConfiguration(JSON.parse(await file.text()));
          if (sharedToken !== importingToken) return;
          appState = state;
          resetBoardSelection();
          uiState.activePresetId = "";
          uiState.toast = "已导入阵容配置。";
          saveState();
        } catch (_) {
          uiState.toast = "无法导入，请选择有效的阵容配置文件。";
        }
        renderApp();
      }, { once: true });
      input.click();
    }
  });

  window.addEventListener("hashchange", () => {
    if (presetDialog.open) presetDialog.close();
    if (!consumeStackDbRequest({ reloadWorkspace: true })) applyLoadedConfig(loadPageConfig());
    renderApp();
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== SAVED_PRESETS_KEY && event.key !== null) return;
    savedPresets = loadSavedPresets();
    renderApp();
  });

  // Keyboard shortcuts for fast facing rotation when a unit is selected (and no text input is focused)
  window.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || document.querySelector("dialog[open]")) return;
    const input = document.activeElement;
    if (input?.matches("[data-number]")) {
      if (e.key === "Enter") input.value = input.defaultValue;
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        commitNumber(input, Number(input.getAttribute("aria-valuenow")) + (e.key === "ArrowUp" ? 1 : -1));
      }
      return;
    }
    if (input?.matches("input, textarea")) return;
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "z") {
      if (undoLastChange()) e.preventDefault();
      return;
    }
    if (!uiState.selectedUid) return;
    const keyMap = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
    if (keyMap[e.key]) {
      const u = appState.units.find((x) => x.uid === uiState.selectedUid);
      if (u && u.zone !== "bench") {
        e.preventDefault();
        u.facing = keyMap[e.key];
        uiState.optMessage = "";
        saveState();
        renderApp();
      }
    }
  });
}

if (typeof document !== "undefined") {
  const start = () => {
    bindEvents();
    bindToolTopbar("app-notice");
    consumeStackDbRequest();
    renderApp();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
}


})();
