import { Pool } from 'pg';
import { env } from '../config/env';

const pool = new Pool({ connectionString: env.DATABASE_URL });

export async function runSeed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    await client.query(`TRUNCATE TABLE shift_templates, nurses, handover_items, bedside_tasks, gap_requests, overtime_records, risk_alerts, audit_logs RESTART IDENTITY CASCADE`);

    await client.query(`
      INSERT INTO shift_templates (code, name, shift_type, required_nurses, start_time, end_time, status, updated_at) VALUES
      ('SHIFT-001', '白班-内科护理站', 'day', 4, '08:00', '16:00', 'active', NOW()),
      ('SHIFT-002', '夜班-内科护理站', 'night', 2, '16:00', '08:00', 'active', NOW()),
      ('SHIFT-003', '晚班-外科护理站', 'evening', 3, '16:00', '22:00', 'active', NOW()),
      ('SHIFT-004', '夜班-外科护理站', 'night', 2, '22:00', '08:00', 'active', NOW()),
      ('SHIFT-005', '节假日特护班', 'holiday', 3, '08:00', '20:00', 'active', NOW()),
      ('SHIFT-006', '重症监护白班', 'day', 3, '08:00', '20:00', 'active', NOW()),
      ('SHIFT-007', '重症监护夜班', 'night', 2, '20:00', '08:00', 'active', NOW()),
      ('SHIFT-008', '急诊护理白班', 'day', 5, '08:00', '16:00', 'active', NOW()),
      ('SHIFT-009', '急诊护理夜班', 'night', 3, '16:00', '08:00', 'active', NOW()),
      ('SHIFT-010', '儿科护理晚班', 'evening', 2, '16:00', '22:00', 'active', NOW());
    `);

    await client.query(`
      INSERT INTO nurses (employee_id, name, department, role, max_night_shifts_per_month, current_night_shift_count, status, updated_at) VALUES
      ('N001', '王丽华', '内科护理站', '主管护师', 6, 4, 'active', NOW()),
      ('N002', '李秀英', '内科护理站', '护师', 6, 5, 'active', NOW()),
      ('N003', '张敏', '内科护理站', '护士', 6, 2, 'active', NOW()),
      ('N004', '陈静', '外科护理站', '主管护师', 6, 3, 'active', NOW()),
      ('N005', '刘芳', '外科护理站', '护师', 6, 6, 'active', NOW()),
      ('N006', '赵雪', '外科护理站', '护士', 6, 1, 'active', NOW()),
      ('N007', '孙丽', '重症监护室', '主管护师', 4, 3, 'active', NOW()),
      ('N008', '周婷', '重症监护室', '护师', 4, 4, 'active', NOW()),
      ('N009', '吴倩', '急诊科', '护师', 6, 5, 'active', NOW()),
      ('N010', '郑欣', '急诊科', '护士', 6, 2, 'active', NOW()),
      ('N011', '黄蓉', '儿科护理站', '护师', 6, 3, 'active', NOW()),
      ('N012', '林娜', '儿科护理站', '护士', 6, 1, 'active', NOW()),
      ('N013', '何芳', '内科护理站', '护士', 6, 0, 'inactive', NOW()),
      ('N014', '谢薇', '外科护理站', '护师', 6, 2, 'active', NOW()),
      ('N015', '罗丹', '重症监护室', '护士', 4, 2, 'active', NOW()),
      ('N016', '梁艳', '急诊科', '主管护师', 6, 4, 'active', NOW()),
      ('N017', '宋佳', '内科护理站', '护士', 6, 1, 'active', NOW()),
      ('N018', '唐丽', '外科护理站', '护士', 6, 3, 'active', NOW()),
      ('N019', '韩梅', '儿科护理站', '主管护师', 6, 2, 'active', NOW()),
      ('N020', '冯雪', '急诊科', '护士', 6, 1, 'active', NOW());
    `);

    await client.query(`
      INSERT INTO handover_items (title, description, responsible_nurse_id, shift_template_id, risk_level, deadline, status, confirmed_at, updated_at) VALUES
      ('3床术后引流管护理交接', '患者术后24小时需密切观察引流液性状', 1, 1, 'high', NOW() + INTERVAL '2 hours', 'pending', NULL, NOW()),
      ('7床血糖监测异常记录', '空腹血糖15.2，需交接夜班持续监测', 2, 2, 'critical', NOW() + INTERVAL '1 hour', 'pending', NULL, NOW()),
      ('12床压疮预防措施确认', 'Braden评分12分，已执行翻身计划', 3, 1, 'medium', NOW() + INTERVAL '4 hours', 'closed', NOW(), NOW()),
      ('5床输液反应观察', '下午出现皮疹，已通知医生', 4, 3, 'high', NOW() + INTERVAL '3 hours', 'pending', NULL, NOW()),
      ('ICU-2床呼吸机参数调整', 'PEEP调至8，氧合指数改善', 7, 6, 'critical', NOW() + INTERVAL '30 minutes', 'pending', NULL, NOW()),
      ('急诊留观区8床外伤清创', '已完成清创缝合，需观察渗血', 9, 8, 'medium', NOW() + INTERVAL '2 hours', 'closed', NOW(), NOW()),
      ('新生儿室3床黄疸监测', '经皮胆红素220，需光疗交接', 11, 10, 'high', NOW() + INTERVAL '1 hour', 'pending', NULL, NOW()),
      ('16床心电监护报警设置', '房颤患者，已调整报警阈值', 1, 1, 'low', NOW() + INTERVAL '6 hours', 'closed', NOW(), NOW()),
      ('9床跌倒风险评估更新', 'Morse评分55，已加床栏', 5, 4, 'medium', NOW() + INTERVAL '3 hours', 'pending', NULL, NOW()),
      ('ICU-5床血气分析复查', '乳酸3.5，需2小时后复查', 8, 7, 'critical', NOW() + INTERVAL '2 hours', 'pending', NULL, NOW()),
      ('4床抗生素皮试结果', '头孢曲松皮试阴性，已执行首剂', 2, 1, 'low', NOW() + INTERVAL '8 hours', 'closed', NOW(), NOW()),
      ('11床术后疼痛评估', 'VAS评分6分，已调整镇痛方案', 4, 3, 'medium', NOW() + INTERVAL '4 hours', 'pending', NULL, NOW()),
      ('急诊抢救室心肺复苏后护理', 'ROSC后低温治疗，需密切监测', 16, 9, 'critical', NOW() + INTERVAL '30 minutes', 'pending', NULL, NOW()),
      ('6床留置针更换确认', '72小时到期，已更换左手背', 3, 1, 'low', NOW() + INTERVAL '12 hours', 'closed', NOW(), NOW()),
      ('ICU-3床CRRT治疗参数', '血流量200，超滤率100', 7, 6, 'high', NOW() + INTERVAL '1 hour', 'pending', NULL, NOW()),
      ('14床出院带药宣教', '降压药用法已宣教，家属已签字', 5, 4, 'low', NOW() + INTERVAL '2 hours', 'closed', NOW(), NOW()),
      ('8床约束具使用评估', '意识模糊，已行肢体约束', 9, 8, 'medium', NOW() + INTERVAL '4 hours', 'pending', NULL, NOW()),
      ('儿科1床发热惊厥预防', '体温39.2，已给退热药', 11, 10, 'high', NOW() + INTERVAL '1 hour', 'pending', NULL, NOW()),
      ('2床出入量统计异常', '尿量<30ml/h，已通知医生', 1, 2, 'critical', NOW() + INTERVAL '30 minutes', 'overdue', NULL, NOW() - INTERVAL '1 hour'),
      ('10床手术切口渗液观察', '敷料渗湿，已更换', 4, 3, 'medium', NOW() + INTERVAL '3 hours', 'pending', NULL, NOW());
    `);

    await client.query(`
      INSERT INTO bedside_tasks (title, bed_number, patient_name, time_window, nurse_id, shift_template_id, status, exception_reason, updated_at) VALUES
      ('晨间基础护理', '3床', '张三', '08:00-09:00', 1, 1, 'closed', NULL, NOW()),
      ('术后引流液记录', '3床', '张三', '09:00-10:00', 1, 1, 'pending', NULL, NOW()),
      ('血糖监测q2h', '7床', '李四', '16:00-18:00', 2, 2, 'exception', '患者拒绝测血糖', NOW()),
      ('压疮预防翻身', '12床', '王五', '08:00-20:00', 3, 1, 'closed', NULL, NOW()),
      ('输液巡视', '5床', '赵六', '16:00-22:00', 4, 3, 'pending', NULL, NOW()),
      ('呼吸机管路护理', 'ICU-2床', '钱七', '08:00-20:00', 7, 6, 'pending', NULL, NOW()),
      ('清创换药', '急诊8床', '孙八', '10:00-11:00', 9, 8, 'closed', NULL, NOW()),
      ('光疗护理', '新生儿3床', '周九', '16:00-22:00', 11, 10, 'pending', NULL, NOW()),
      ('心电监护观察', '16床', '吴十', '08:00-16:00', 1, 1, 'closed', NULL, NOW()),
      ('防跌倒巡视', '9床', '郑十一', '22:00-08:00', 5, 4, 'pending', NULL, NOW()),
      ('血气分析采集', 'ICU-5床', '王十二', '20:00-22:00', 8, 7, 'exception', '动脉穿刺失败', NOW()),
      ('抗生素给药', '4床', '李十三', '08:00-09:00', 2, 1, 'closed', NULL, NOW()),
      ('疼痛评估', '11床', '张十四', '16:00-18:00', 4, 3, 'pending', NULL, NOW()),
      ('低温治疗监测', '急诊抢救室', '刘十五', '16:00-08:00', 16, 9, 'pending', NULL, NOW()),
      ('留置针维护', '6床', '陈十六', '14:00-15:00', 3, 1, 'closed', NULL, NOW()),
      ('CRRT监测', 'ICU-3床', '杨十七', '08:00-20:00', 7, 6, 'pending', NULL, NOW()),
      ('出院指导', '14床', '黄十八', '09:00-10:00', 5, 4, 'closed', NULL, NOW()),
      ('约束具巡视', '8床', '林十九', '08:00-16:00', 9, 8, 'exception', '家属要求解除约束', NOW()),
      ('体温监测', '儿科1床', '何二十', '16:00-22:00', 11, 10, 'pending', NULL, NOW()),
      ('出入量记录', '2床', '罗二十一', '16:00-08:00', 1, 2, 'overdue', '记录不及时', NOW() - INTERVAL '2 hours');
    `);

    await client.query(`
      INSERT INTO gap_requests (name, shift_template_id, requested_nurse_id, note, status, updated_at) VALUES
      ('内科夜班人手不足申请', 2, NULL, '原排班2人，现需3人覆盖', 'pending', NOW()),
      ('外科晚班临时缺口', 3, 14, '李秀英临时调休，需替班', 'pending', NOW()),
      ('ICU夜班主管护师缺口', 7, NULL, '需具备CRRT资质护士', 'review', NOW()),
      ('节假日特护班增援', 5, 16, '梁艳申请加班', 'closed', NOW()),
      ('急诊夜班人手补充', 9, NULL, '预计接诊量增大', 'pending', NOW()),
      ('儿科晚班替班申请', 10, 12, '林娜替黄蓉班', 'pending', NOW()),
      ('内科白班临时缺员', 1, NULL, '王丽华病假', 'exception', NOW()),
      ('外科夜班人手缺口', 4, NULL, '需增加1人', 'pending', NOW()),
      ('重症监护白班增援', 6, 15, '罗丹申请支援', 'closed', NOW()),
      ('急诊白班高峰支援', 8, NULL, '上午10-12点高峰', 'pending', NOW());
    `);

    await client.query(`
      INSERT INTO overtime_records (nurse_id, shift_template_id, overtime_hours, night_shift_count, risk_level, status, updated_at) VALUES
      (1, 2, 12, 4, 'medium', 'active', NOW()),
      (2, 2, 18, 5, 'high', 'active', NOW()),
      (4, 4, 8, 3, 'low', 'active', NOW()),
      (5, 4, 24, 6, 'critical', 'active', NOW()),
      (7, 7, 10, 3, 'medium', 'active', NOW()),
      (8, 7, 15, 4, 'high', 'active', NOW()),
      (9, 9, 20, 5, 'high', 'active', NOW()),
      (11, 10, 6, 2, 'low', 'active', NOW()),
      (16, 9, 14, 4, 'medium', 'active', NOW()),
      (3, 1, 4, 1, 'low', 'active', NOW()),
      (6, 3, 8, 2, 'low', 'active', NOW()),
      (14, 3, 12, 3, 'medium', 'active', NOW()),
      (17, 1, 6, 2, 'low', 'active', NOW()),
      (18, 4, 10, 3, 'medium', 'active', NOW()),
      (19, 10, 8, 2, 'low', 'active', NOW()),
      (20, 8, 5, 1, 'low', 'active', NOW()),
      (10, 8, 16, 4, 'high', 'active', NOW()),
      (12, 10, 4, 1, 'low', 'active', NOW()),
      (13, 1, 0, 0, 'low', 'inactive', NOW()),
      (15, 6, 6, 2, 'low', 'active', NOW());
    `);

    await client.query(`
      INSERT INTO risk_alerts (name, related_batch_id, alert_type, message, status, resolved_at, updated_at) VALUES
      ('夜班人手缺口预警', 1, 'gap', '内科夜班当前仅1人，低于最低配置2人', 'active', NULL, NOW()),
      ('连续夜班超限预警', 2, 'overtime', '李秀英连续夜班5次，接近月度上限6次', 'active', NULL, NOW()),
      ('交接事项超期预警', 3, 'handover', '2床出入量统计异常已超期1小时未确认', 'active', NULL, NOW()),
      ('床旁任务异常预警', 4, 'bedside', '7床血糖监测患者拒绝，需医生介入', 'active', NULL, NOW()),
      ('加班均衡度预警', 5, 'balance', '刘芳近30天加班24小时，均衡度评分低于30', 'active', NULL, NOW()),
      ('ICU资质缺口预警', 6, 'qualification', 'ICU夜班需CRRT资质护士，当前无匹配', 'review', NULL, NOW()),
      ('节假日排班风险', 7, 'holiday', '节假日特护班仅2人确认到岗', 'closed', NOW(), NOW()),
      ('急诊接诊高峰预警', 8, 'peak', '预计上午10-12点急诊接诊量增大', 'active', NULL, NOW()),
      ('术后护理交接遗漏', 9, 'handover', '3床术后引流管护理交接待确认', 'active', NULL, NOW()),
      ('约束具使用争议', 10, 'bedside', '8床家属要求解除约束，需评估', 'active', NULL, NOW());
    `);

    await client.query('COMMIT');
    console.log('Seed data inserted successfully');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Seed failed:', err);
    throw err;
  } finally {
    client.release();
  }
}

if (require.main === module) {
  runSeed().then(() => process.exit(0)).catch(() => process.exit(1));
}
