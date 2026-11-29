const STORAGE_KEY = 'htba_sotay_lamsang_v3';
    const SIDEBAR_PREF_KEY = 'htba_sidebar_hidden_v1';
    const THEME_PREF_KEY = 'htba_theme_v1';

    const MAIN_SPECIALTIES = [
      { id: 'Nội khoa', short: 'Nội', defaultSubtype: 'NOI', extraLabel: 'Bệnh nền / Yếu tố nguy cơ' },
      { id: 'Ngoại khoa', short: 'Ngoại', defaultSubtype: 'NGOAI_TIEN_PHAU', extraLabel: 'Tiền / Hậu phẫu' },
      { id: 'Sản khoa', short: 'Sản', defaultSubtype: 'SAN_TIEN_SAN', extraLabel: 'PARA / Tuổi thai' },
      { id: 'Nhi khoa', short: 'Nhi', defaultSubtype: 'NHI', extraLabel: 'Cân nặng / Tiêm chủng' }
    ];

    const SUBTYPE_META = {
      NOI: { label: 'Nội khoa', specialty: 'Nội khoa', reasoningTitle: 'Biện luận lâm sàng', clsGroups: [['DIAGNOSTIC', 'CLS chẩn đoán'], ['ROUTINE', 'CLS thường quy & hỗ trợ điều trị']] },
      NHI: { label: 'Nhi khoa', specialty: 'Nhi khoa', reasoningTitle: 'Biện luận lâm sàng (Nhi)', clsGroups: [['DIAGNOSTIC', 'CLS chẩn đoán'], ['ROUTINE', 'CLS hỗ trợ điều trị & theo dõi']] },
      NGOAI_TIEN_PHAU: { label: 'Ngoại — Tiền phẫu', specialty: 'Ngoại khoa', reasoningTitle: 'Biện luận chẩn đoán', clsGroups: [['DIAGNOSTIC', 'CLS chẩn đoán'], ['ROUTINE', 'CLS tiền phẫu & thường quy']] },
      NGOAI_HAU_PHAU: { label: 'Ngoại — Hậu phẫu', specialty: 'Ngoại khoa', reasoningTitle: 'Nhận xét & Biện luận hậu phẫu', clsGroups: [['SURGICAL_DECISIVE', 'CLS quyết định chẩn đoán'], ['SURGICAL_ABNORMAL', 'CLS có giá trị bất thường khác'], ['SURGICAL_NORMAL', 'CLS trong giới hạn bình thường'], ['FOLLOWUP', 'CLS theo dõi hậu phẫu']] },
      SAN_TIEN_SAN: { label: 'Sản — Tiền sản', specialty: 'Sản khoa', reasoningTitle: 'Biện luận lâm sàng (Tiền sản)', clsGroups: [['DIAGNOSTIC', 'CLS chuyên khoa (Siêu âm thai, NST)'], ['ROUTINE', 'XN thường quy & chẩn đoán']] },
      SAN_HAU_SAN: { label: 'Sản — Hậu sản / Hậu phẫu', specialty: 'Sản khoa', reasoningTitle: 'Biện luận hậu sản & chỉ định can thiệp', clsGroups: [['DIAGNOSTIC', 'CLS chẩn đoán / hậu sản'], ['ROUTINE', 'CLS thường quy & theo dõi']] }
    };

    const NORMAL_MACROS = {
      general: '- Bệnh nhân tỉnh, tiếp xúc tốt\n- Dấu hiệu sinh tồn:\n  • Mạch: … lần/phút\n  • Huyết áp: … mmHg\n  • Nhịp thở: … lần/phút\n  • Nhiệt độ: … độ C\n- Thể trạng:\n  • Cao … cm, nặng … kg\n  • Chỉ số BMI: … kg/m2, thể trạng …\n- Da niêm hồng\n- Lông, tóc không dễ gãy rụng, móng tay bóng không dễ gãy.\n- Sờ hạch ngoại biên không chạm, tuyến giáp không to\n- Không phù',
      cardiovascular: '- Lồng ngực cân đối, không biến dạng, không có ổ đập bất thường, mỏm tim nằm ở khoang liên sườn 5 đường trung đòn trái\n- Rung miu (-), dấu Harzer (-)\n- Nhịp tim đều, tần số khoảng … lần/phút; tiếng tim T1 trầm dài, rõ ở mỏm tim, tiếng T2 thanh gọn, rõ ở đáy tim; không tiếng thổi bệnh lý\n- Mạch ngoại biên đối xứng 2 bên',
      respiratory: '- Lồng ngực 2 bên cân đối, di động đều theo nhịp thở, nhịp thở đều, 20 lần/phút, không co kéo cơ hô hấp phụ, không sẹo mổ cũ, không khối u\n- Ấn các điểm đau thành ngực (-), rung thanh đều 2 bên\n- Gõ trong đều khắp 2 phế trường\n- Rì rào phế nang êm dịu, rõ ở khắp 2 phế trường, tiếng khí-phế quản thô ráp, âm sắc cao, không có tiếng ran bệnh lý',
      gi: '- Bụng thon đều, phẳng, cân đối hai bên, rốn lõm không lồi, di động đều theo nhịp thở, không sẹo mổ cũ, không có tuần hoàn bàng hệ\n- Nhu động ruột 6 lần/2 phút; không âm thổi động mạch chủ bụng, động mạch thận\n- Gõ bụng trong, không âm đục bất thường\n- Sờ bụng mềm, ấn không đau, chạm thận 2 bên (-), bập bềnh thận 2 bên (-), rung thận 2 bên (-), không sờ thấy khối u bất thường',
      renal: 'Hố thắt lưng 2 bên không sưng nề. Chạm thận 2 bên (-), bập bềnh thận 2 bên (-), rung thận 2 bên (-), không điểm đau niệu quản.',
      neuro: 'Tỉnh, Glasgow 15đ. Cổ mềm, Kernig (-), Brudzinski (-). 12 đôi dây thần kinh sọ chưa ghi nhận bất thường. Cơ lực tứ chi đều 5/5, phản xạ gân xương bình thường, không dấu thần kinh định vị.',
      neuro_ob: 'Tỉnh, không đau đầu, không nhìn mờ, không dấu thần kinh định vị. Phản xạ gân xương bình thường (không tăng phản xạ gợi ý tiền sản giật).',
      neuro_peds: 'Trẻ tỉnh táo, chơi ngoan, không co giật. Thóp trước phẳng, không phồng. Cổ mềm, không dấu thần kinh định vị.',
      msk: '- Khớp: Các khớp ngoại biên cân đối hai bên, không sưng, nóng, đỏ, đau. Không biến dạng khớp, không lệch trục chi. Da vùng khớp bình thường, không sẹo mổ cũ, không hạt dưới da. Tầm vận động (ROM) chủ động và thụ động của các khớp (vai, khuỷu, cổ - bàn tay, háng, gối, cổ - bàn chân) trong giới hạn bình thường, không tiếng lạo xạo khi vận động, khớp vững. Các nghiệm pháp khớp âm tính.\n- Cột sống: Cột sống cổ, ngực, thắt lưng giữ nguyên đường cong sinh lý, không gù, không vẹo, không tư thế chống đau. Ấn dọc các mỏm gai và khối cơ cạnh sống hai bên không đau, cơ cạnh sống không co cứng. Tầm vận động cột sống (cúi, ngửa, nghiêng, xoay) bình thường. Nghiệm pháp Lasègue (-) hai bên.\n- Cơ: Các khối cơ hai bên cân đối, không teo cơ, không phì đại, không rung giật bó cơ. Trương lực cơ (độ chắc, độ doãi, độ ve vẩy) bình thường. Cơ lực tứ chi đều 5/5.\n- Xương: Không biến dạng xương, không gồ xương bất thường. Ấn dọc thân các xương dài không có điểm đau chói cố định. Chiều dài tương đối và tuyệt đối hai chi cân xứng.',
      ob_prenatal: 'Khám vú: 2 vú cân đối, núm vú không tụt.\nKhám bụng: TC hình trứng, trục dọc, BCTC ... cm, VB ... cm, Leopold ngôi đầu lưng trái, cơn co TC (-), tim thai 140 l/p đều rõ.\nKhám âm đạo: CTC đóng/mở ... cm, ối còn, khung chậu bình thường trên lâm sàng.',
      ob_postpartum: 'Khám vú: 2 vú mềm/căng sữa đều, đầu vú không nứt.\nKhám bụng: TC co hồi chắc dưới rốn ... cm, ấn không đau, vết mổ khô.\nKhám TSM & sản dịch: Vết may TSM khô, không sưng tụ máu; sản dịch đỏ sẫm lượng vừa, không hôi.\nKhám bé: Bé hồng hào, khóc to, bú tốt, rốn khô, tiêu tiểu bình thường.',
      other: 'Chưa ghi nhận bất thường',
      quad_cardiovascular: {
        inspection: 'Lồng ngực cân đối, không biến dạng, không có ổ đập bất thường, mỏm tim nằm ở khoang liên sườn 5 đường trung đòn trái.',
        palpation: 'Rung miu (-), dấu Harzer (-). Mạch ngoại biên đối xứng 2 bên.',
        percussion: 'Diện đục tim trong giới hạn bình thường.',
        auscultation: 'Nhịp tim đều, tần số khoảng … lần/phút; tiếng tim T1 trầm dài, rõ ở mỏm tim, tiếng T2 thanh gọn, rõ ở đáy tim; không tiếng thổi bệnh lý.'
      },
      quad_respiratory: {
        inspection: 'Lồng ngực 2 bên cân đối, di động đều theo nhịp thở, nhịp thở đều, 20 lần/phút, không co kéo cơ hô hấp phụ, không sẹo mổ cũ, không khối u.',
        palpation: 'Ấn các điểm đau thành ngực (-), rung thanh đều 2 bên.',
        percussion: 'Gõ trong đều khắp 2 phế trường.',
        auscultation: 'Rì rào phế nang êm dịu, rõ ở khắp 2 phế trường, tiếng khí-phế quản thô ráp, âm sắc cao, không có tiếng ran bệnh lý.'
      },
      quad_gi: {
        inspection: 'Bụng thon đều, phẳng, cân đối hai bên, rốn lõm không lồi, di động đều theo nhịp thở, không sẹo mổ cũ, không có tuần hoàn bàng hệ.',
        palpation: 'Sờ bụng mềm, ấn không đau, chạm thận 2 bên (-), bập bềnh thận 2 bên (-), rung thận 2 bên (-), không sờ thấy khối u bất thường.',
        percussion: 'Gõ bụng trong, không âm đục bất thường.',
        auscultation: 'Nhu động ruột 6 lần/2 phút; không âm thổi động mạch chủ bụng, động mạch thận.'
      },
      quad_other: {
        inspection: 'Chưa ghi nhận bất thường.',
        palpation: 'Chưa ghi nhận bất thường.',
        percussion: 'Chưa ghi nhận bất thường.',
        auscultation: 'Chưa ghi nhận bất thường.'
      },
      msk_surgical: {
        inspection: 'Các khớp ngoại biên cân đối hai bên, không sưng, nóng, đỏ, đau, không biến dạng khớp, không lệch trục chi. Da vùng khớp bình thường, không sẹo mổ cũ, không hạt dưới da. Cột sống giữ nguyên đường cong sinh lý, không gù vẹo; các khối cơ hai bên cân đối, không teo cơ, không phì đại; không biến dạng xương.',
        palpation: 'Ấn dọc các mỏm gai, khối cơ cạnh sống và thân các xương dài không có điểm đau chói cố định; cơ cạnh sống không co cứng; không rung giật bó cơ; trương lực cơ (độ chắc, độ doãi, độ ve vẩy) bình thường.',
        measurement: 'Chiều dài tương đối và tuyệt đối hai chi cân xứng; tầm vận động (ROM) chủ động và thụ động của các khớp (vai, khuỷu, cổ - bàn tay, háng, gối, cổ - bàn chân) và cột sống (cúi, ngửa, nghiêng, xoay) trong giới hạn bình thường.',
        movement: 'Không tiếng lạo xạo khi vận động, khớp vững. Các nghiệm pháp khớp âm tính, nghiệm pháp Lasègue (-) hai bên. Cơ lực tứ chi đều 5/5.'
      }
    };

    const FOLDER_COLORS = ['#0284c7', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#64748b'];

    function buildDefaultOrgans(subtype) {
      if (subtype === 'NGOAI_TIEN_PHAU') {
        return [
          { key: 'general', title: 'Toàn trạng', mode: 'text', value: '' },
          { key: 'cardiovascular', title: 'Khám tim', mode: 'quad', quad: { inspection: '', palpation: '', percussion: '', auscultation: '' } },
          { key: 'respiratory', title: 'Khám phổi', mode: 'quad', quad: { inspection: '', palpation: '', percussion: '', auscultation: '' } },
          { key: 'gi', title: 'Khám bụng', mode: 'quad', quad: { inspection: '', palpation: '', percussion: '', auscultation: '' } },
          { key: 'msk_surgical', title: 'Cơ – Xương – Khớp', mode: 'msk_surgical', sub: { inspection: '', palpation: '', measurement: '', movement: '' } },
          { key: 'other', title: 'Cơ quan chuyên khoa / Cơ quan khác', mode: 'quad', quad: { inspection: '', palpation: '', percussion: '', auscultation: '' } }
        ];
      }
      if (subtype === 'NGOAI_HAU_PHAU') {
        return [
          { key: 'symptoms', title: 'Triệu chứng cơ năng', mode: 'text', value: '' },
          { key: 'general', title: 'Toàn trạng (Tri giác, da niêm, sinh hiệu)', mode: 'text', value: '' },
          { key: 'respiratory', title: 'Khám lồng ngực – Hô hấp', mode: 'text', value: '' },
          { key: 'cardiovascular', title: 'Khám tim', mode: 'text', value: '' },
          { key: 'gi', title: 'Khám bụng (Vết mổ & Ống dẫn lưu)', mode: 'text', value: '' },
          { key: 'msk_surgical', title: 'Cơ – Xương – Khớp', mode: 'msk_surgical', sub: { inspection: '', palpation: '', measurement: '', movement: '' } },
          { key: 'other', title: 'Khám các cơ quan khác', mode: 'text', value: '' }
        ];
      }
      if (subtype === 'SAN_TIEN_SAN') {
        return [
          { key: 'general', title: 'Toàn thân (Sinh hiệu, BMI / Tăng cân thai kỳ, Phù)', mode: 'text', value: '' },
          { key: 'ob_prenatal', title: 'Khám chuyên khoa Sản (Tiền sản)', mode: 'ob_prenatal', sub: { breast: '', abdomen: '', vaginal: '' } },
          { key: 'respiratory', title: 'Hô hấp', mode: 'text', value: '' },
          { key: 'cardiovascular', title: 'Tuần hoàn', mode: 'text', value: '' },
          { key: 'gi', title: 'Tiêu hóa', mode: 'text', value: '' },
          { key: 'renal', title: 'Thận – Tiết niệu', mode: 'text', value: '' },
          { key: 'neuro_ob', title: 'Thần kinh (Dấu tiền sản giật, phản xạ gân xương)', mode: 'text', value: '' },
          { key: 'msk', title: 'Cơ – Xương – Khớp', mode: 'text', value: '' },
          { key: 'other', title: 'Các cơ quan khác', mode: 'text', value: '' }
        ];
      }
      if (subtype === 'SAN_HAU_SAN') {
        return [
          { key: 'general', title: 'Toàn thân (Sinh hiệu, da niêm, thể trạng)', mode: 'text', value: '' },
          { key: 'ob_postpartum', title: 'Khám chuyên khoa Sản (Hậu sản / Hậu phẫu)', mode: 'ob_postpartum', sub: { breast: '', abdomen: '', perineum: '', newborn: '' } },
          { key: 'respiratory', title: 'Hô hấp', mode: 'text', value: '' },
          { key: 'cardiovascular', title: 'Tuần hoàn', mode: 'text', value: '' },
          { key: 'gi', title: 'Tiêu hóa', mode: 'text', value: '' },
          { key: 'renal', title: 'Thận – Tiết niệu', mode: 'text', value: '' },
          { key: 'neuro_ob', title: 'Thần kinh (Dấu tiền sản giật, phản xạ gân xương)', mode: 'text', value: '' },
          { key: 'msk', title: 'Cơ – Xương – Khớp', mode: 'text', value: '' },
          { key: 'other', title: 'Các cơ quan khác', mode: 'text', value: '' }
        ];
      }
      if (subtype === 'NHI') {
        return [
          { key: 'general', title: 'Toàn thân & Nhân trắc (AVPU/GCS, CN, CC, Vòng đầu, Z-score WHO)', mode: 'text', value: '' },
          { key: 'respiratory', title: 'Hô hấp', mode: 'text', value: '' },
          { key: 'cardiovascular', title: 'Tuần hoàn', mode: 'text', value: '' },
          { key: 'gi', title: 'Tiêu hóa', mode: 'text', value: '' },
          { key: 'renal', title: 'Thận – Tiết niệu', mode: 'text', value: '' },
          { key: 'neuro_peds', title: 'Thần kinh (kèm Thóp trước)', mode: 'text', value: '' },
          { key: 'msk', title: 'Cơ – Xương – Khớp & Tai – Mũi – Họng (Họng, Amidan, Tai)', mode: 'text', value: '' },
          { key: 'other', title: 'Các cơ quan khác', mode: 'text', value: '' }
        ];
      }
      // NOI
      return [
        { key: 'general', title: 'Toàn thân (Tri giác, Sinh hiệu, BMI IDI & WPRO, Phù, Hạch)', mode: 'text', value: '' },
        { key: 'cardiovascular', title: 'Tuần hoàn', mode: 'text', value: '' },
        { key: 'respiratory', title: 'Hô hấp', mode: 'text', value: '' },
        { key: 'gi', title: 'Tiêu hóa', mode: 'text', value: '' },
        { key: 'renal', title: 'Thận – Tiết niệu', mode: 'text', value: '' },
        { key: 'neuro', title: 'Thần kinh (12 dây sọ, vận động 0/5–5/5, phản xạ, cảm giác)', mode: 'text', value: '' },
        { key: 'msk', title: 'Cơ – Xương – Khớp', mode: 'text', value: '' },
        { key: 'other', title: 'Các cơ quan khác', mode: 'text', value: '' }
      ];
    }

    const DEFAULT_STATE = {
      rotation: { name: 'Nội Tổng Quát', short: 'Nội', week: 3, totalWeeks: 4 },
      folders: [
        { id: 'fld_thi', name: 'Bệnh án thi cuối kỳ', color: '#0284c7' },
        { id: 'fld_truc', name: 'Ca hay đi trực', color: '#f59e0b' },
        { id: 'fld_to3', name: 'Giao ban Tổ 3', color: '#10b981' }
      ],
      cases: [
        {
          id: 'ba_1',
          patient: 'NGUYỄN VĂN A.',
          specialty: 'Nội khoa',
          templateSubtype: 'NOI',
          status: 'Chờ giao ban',
          folderId: 'fld_thi',
          subSpecialtyTags: ['Nội Thần kinh'],
          hospitalName: 'BV ĐK TP',
          specialtyExtra: 'THA 8 năm, Rung nhĩ không dùng kháng đông đều',
          legacySpecialtyData: [],
          admin: { age: '64 tuổi (1962)', sex: 'Nam', ethnicity: 'Kinh', job: 'Cán bộ hưu trí (trước làm kế toán)', address: 'Ninh Kiều, Cần Thơ (SĐT con: 0912.xxx.xxx)', admitTime: '07:15 27/11/2026', examTime: '19:30 28/11/2026' },
          chief: 'Yếu nửa người phải, nói đớ đột ngột giờ thứ 3',
          history: {
            onset: 'Cách nhập viện 3 giờ, khi đang ăn sáng bệnh nhân đột ngột yếu tay chân phải, méo miệng sang trái, nói khó, không đau đầu dữ dội, không nôn ói.',
            preHospital: 'Chưa xử trí gì tại nhà, người nhà đưa thẳng vào cấp cứu.',
            atAdmission: 'Tỉnh, tiếp xúc chậm, Glasgow 14đ (E4V4M6). M: 92 l/p không đều, HA: 165/95 mmHg, SpO2: 97%, ĐH mao mạch: 6.4 mmol/L.',
            progression: 'Ngày 1–2: Tỉnh hơn, nói còn đớ nhẹ, sức cơ tay chân phải cải thiện lên 3/5.',
            current: 'Tỉnh, ăn uống không sặc, còn yếu nhẹ nửa người phải.'
          },
          pastHistory: {
            internal: 'Tăng huyết áp 8 năm, rung nhĩ phát hiện 2 năm nhưng tự ngưng thuốc kháng đông 3 tháng nay.',
            surgicalOb: 'Chưa ghi nhận phẫu thuật.',
            allergy: 'Chưa ghi nhận dị ứng thuốc hay thức ăn.',
            habits: 'Hút thuốc lá 15 gói-năm (đã bỏ 5 năm).',
            family: 'Cha có tiền sử tăng huyết áp.',
            epidemiology: 'Không ghi nhận yếu tố dịch tễ đặc biệt.'
          },
          organs: [
            { key: 'general', title: 'Toàn thân (Tri giác, Sinh hiệu, BMI IDI & WPRO, Phù, Hạch)', mode: 'text', value: 'Tỉnh, Glasgow 15đ. M: 86 l/p không đều, HA tay phải 145/85 mmHg, tay trái 140/85 mmHg, NT: 18 l/p, SpO2: 98%, T: 36.8°C. CC: 165cm, CN: 64kg → BMI: 23.5 (Thừa cân theo IDI & WPRO). Da niêm hồng, không phù.' },
            { key: 'neuro', title: 'Thần kinh (12 dây sọ, vận động 0/5–5/5, phản xạ, cảm giác)', mode: 'text', value: 'Liệt dây VII trung ương phải. Sức cơ tay phải 3/5, chân phải 3/5; bên trái 5/5. Phản xạ gân xương bên phải tăng nhẹ, Babinski (+) phải. Cổ mềm.' },
            { key: 'cardiovascular', title: 'Tuần hoàn', mode: 'text', value: 'Nhịp tim không đều (loạn nhịp hoàn toàn), tần số ~88 l/p, không âm thổi bệnh lý.' },
            { key: 'respiratory', title: 'Hô hấp', mode: 'text', value: NORMAL_MACROS.respiratory },
            { key: 'gi', title: 'Tiêu hóa', mode: 'text', value: NORMAL_MACROS.gi },
            { key: 'renal', title: 'Thận – Tiết niệu', mode: 'text', value: NORMAL_MACROS.renal },
            { key: 'msk', title: 'Cơ – Xương – Khớp', mode: 'text', value: NORMAL_MACROS.msk },
            { key: 'other', title: 'Các cơ quan khác', mode: 'text', value: NORMAL_MACROS.other }
          ],
          summary: 'Bệnh nhân nam 64 tuổi vào viện vì yếu nửa người phải và nói đớ đột ngột giờ thứ 3. Qua hỏi bệnh và thăm khám ghi nhận: Hội chứng liệt nửa người phải kiểu trung ương (sức cơ 3/5, liệt VII TW phải, Babinski + phải); Loạn nhịp hoàn toàn; Tiền sử THA 8 năm, rung nhĩ bỏ trị kháng đông.',
          diagnosis: 'Nhồi máu não bán cầu trái (vùng chi phối ĐM não giữa) nghi do thuyên tắc từ tim / Rung nhĩ – THA',
          diffDiagnosis: 'Xuất huyết não bán cầu trái; Hạ đường huyết giả đột quỵ.',
          reasoning: '1. Chẩn đoán sơ bộ: Khởi phát đột ngột dấu thần kinh định vị (liệt nửa người phải + liệt VII TW phải) trên nền rung nhĩ không kháng đông và THA gợi ý mạnh đột quỵ thiếu máu cục bộ vùng ĐM não giữa trái do huyết khối từ tim.\n2. Loại trừ phân biệt: ĐH mao mạch 6.4 mmol/L loại trừ hạ đường huyết. Cần CT sọ não không cản quang khẩn để loại trừ xuất huyết não trước khi quyết định tiêu sợi huyết.\n3. Yếu tố thúc đẩy: Tự ngưng kháng đông đường uống 3 tháng nay.',
          paraclinicalItems: [
            {
              id: 'cls_1',
              clinicalGroup: 'DIAGNOSTIC',
              modality: 'IMAGING',
              title: 'CT-scan sọ não không cản quang',
              performedAt: '07:40 27/11',
              conclusion: 'Chưa ghi nhận hình ảnh xuất huyết nội sọ; xóa mờ nhẹ nhân bèo trái (ASPECTS 9đ).',
              labRows: [],
              images: []
            },
            {
              id: 'cls_2',
              clinicalGroup: 'DIAGNOSTIC',
              modality: 'FUNCTIONAL',
              title: 'Điện tâm đồ (ECG 12 chuyển đạo)',
              performedAt: '07:25 27/11',
              conclusion: 'Rung nhĩ đáp ứng thất trung bình ~92 l/p, không thay đổi ST-T cấp.',
              labRows: [],
              images: []
            },
            {
              id: 'cls_3',
              clinicalGroup: 'ROUTINE',
              modality: 'LAB',
              title: 'Công thức máu & Đông máu',
              performedAt: '07:30 27/11',
              conclusion: 'WBC 8.9 G/L, Hb 14.1 g/dL, Tiểu cầu 225 G/L, INR 1.05 (đủ điều kiện an toàn đông máu).',
              labRows: [
                { name: 'WBC', value: '8.9', ref: '4.0–10.0 G/L', flag: 'normal' },
                { name: 'Hb', value: '14.1', ref: '13.5–17.5 g/dL', flag: 'normal' },
                { name: 'PLT', value: '225', ref: '150–400 G/L', flag: 'normal' },
                { name: 'INR', value: '1.05', ref: '0.8–1.2', flag: 'normal' }
              ],
              images: []
            }
          ],
          finalDiagnosis: 'Nhồi máu não bán cầu trái (ASPECTS 9đ) nghi do thuyên tắc từ tim / Rung nhĩ – Tăng huyết áp.',
          treatment: 'Nguyên tắc: Tái tưới máu sớm nếu còn cửa sổ, kiểm soát HA mục tiêu, dự phòng thứ phát huyết khối (khởi động lại kháng đông NOAC theo quy tắc 1-3-6-12), tập phục hồi chức năng sớm.\nCụ thể: Atorvastatin 40mg tối, kiểm soát HA đường uống, tập vật lý trị liệu vận động tại giường.',
          prognosis: 'Gần: Trung bình khá (ASPECTS cao, sức cơ đang cải thiện 3/5).\nXa: Nguy cơ tái phát cao nếu không tuân thủ kháng đông và kiểm soát huyết áp.',
          recordNotes: '• Thầy A hay hỏi: Phân biệt liệt VII trung ương vs ngoại biên; Cách tính điểm CHA2DS2-VASc và HAS-BLED.\n• Nhớ kiểm tra lại siêu âm tim qua thành ngực ngày mai xem có huyết khối tiểu nhĩ trái không.',
          pinned: true,
          deletedAt: null,
          updatedAt: 'Hôm nay'
        },
        {
          id: 'ba_4',
          patient: 'PHẠM THỊ D.',
          specialty: 'Ngoại khoa',
          templateSubtype: 'NGOAI_HAU_PHAU',
          status: 'Chờ giao ban',
          folderId: 'fld_to3',
          subSpecialtyTags: ['Ngoại Tiêu hóa'],
          hospitalName: 'BV ĐK TP',
          specialtyExtra: 'Hậu phẫu ngày 2 — Nội soi cắt ruột thừa',
          legacySpecialtyData: [],
          admin: { age: '34 tuổi (1992)', sex: 'Nữ', ethnicity: 'Kinh', job: 'Nhân viên văn phòng', address: 'Cái Răng, Cần Thơ', admitTime: '20:00 26/11/2026', examTime: '08:00 28/11/2026' },
          chief: 'Đau hố chậu phải 14 giờ kèm sốt nhẹ',
          surgicalHistory: {
            onset: 'Cách NV 14 giờ đau âm ỉ quanh rốn, sau 6 giờ khu trú hố chậu phải, buồn nôn, ăn kém.',
            past: 'Khỏe mạnh, chưa mổ bụng trước đây, không dị ứng.',
            atAdmission: 'Tỉnh, sốt 38.1°C, ấn đau chói điểm McBurney (+), phản ứng thành bụng khu trú HCP.',
            erPlan: 'Chẩn đoán LS: Theo dõi viêm ruột thừa cấp. Xử trí: Nhịn ăn, truyền dịch, làm XN tiền phẫu & siêu âm bụng.',
            surgeryDx: 'Viêm ruột thừa cấp sung huyết – hóa mủ chưa vỡ',
            surgeryType: 'Cấp cứu',
            surgeryDelayHours: '4 giờ',
            surgeryTime: '00:15 27/11/2026',
            surgeryMethod: 'Phẫu thuật nội soi cắt ruột thừa 3 trocar',
            surgeryReport: 'Ổ bụng ít dịch đục vùng HCP, ruột thừa vị trí sau manh tràng kích thước 9×60mm sung huyết có giả mạc, gốc ruột thừa còn tốt. Kẹp cắt mạc treo, buộc gốc ruột thừa bằng Hem-o-lok, rửa sạch HCP, không đặt dẫn lưu.',
            postOpCourse: 'HP ngày 1: Tỉnh, đau nhẹ vết mổ, chưa trung tiện, truyền dịch + kháng sinh.\nHP ngày 2: Hết sốt, đã trung tiện được, bắt đầu uống nước và ăn cháo loãng.'
          },
          postOpDay: 'Hậu phẫu ngày thứ 2',
          organs: [
            { key: 'symptoms', title: 'Triệu chứng cơ năng', mode: 'text', value: 'Giảm đau nhiều vết mổ trocar, đã trung tiện, tiểu tự chủ nước tiểu vàng trong, không sốt, không buồn nôn.' },
            { key: 'general', title: 'Toàn trạng (Tri giác, da niêm, sinh hiệu)', mode: 'text', value: 'Tỉnh, da niêm hồng. M: 78 l/p, HA: 115/75 mmHg, T: 36.8°C, NT: 18 l/p.' },
            { key: 'respiratory', title: 'Khám lồng ngực – Hô hấp', mode: 'text', value: NORMAL_MACROS.respiratory },
            { key: 'cardiovascular', title: 'Khám tim', mode: 'text', value: NORMAL_MACROS.cardiovascular },
            { key: 'gi', title: 'Khám bụng (Vết mổ & Ống dẫn lưu)', mode: 'text', value: 'Bụng mềm, không chướng. 3 vết mổ trocar rốn – hạ vị – hố chậu trái khô sạch, không sưng đỏ, không rỉ dịch. Không đặt ống dẫn lưu. Nhu động ruột 6 l/p.' },
            { key: 'msk_surgical', title: 'Cơ – Xương – Khớp', mode: 'msk_surgical', sub: { ...NORMAL_MACROS.msk_surgical } },
            { key: 'other', title: 'Khám các cơ quan khác', mode: 'text', value: NORMAL_MACROS.other }
          ],
          summary: 'Bệnh nhân nữ 34 tuổi, hậu phẫu ngày thứ 2 phẫu thuật nội soi cắt ruột thừa vì viêm ruột thừa cấp hóa mủ chưa vỡ. Hiện sinh hiệu ổn, hết sốt, đã trung tiện, bụng mềm, vết mổ khô. Kết luận: Diễn tiến hậu phẫu ổn định, chưa ghi nhận biến chứng.',
          diagnosis: 'Hậu phẫu ngày 2 nội soi cắt ruột thừa / Viêm ruột thừa cấp hóa mủ — Hiện ổn',
          diffDiagnosis: '',
          reasoning: 'Nhận xét: Chỉ định mổ cấp cứu sau nhập viện 4 giờ là phù hợp. Ruột thừa chưa vỡ nên không cần đặt dẫn lưu, giúp bệnh nhân phục hồi nhanh và giảm đau sau mổ. Tiếp tục theo dõi dấu hiệu nhiễm trùng vết mổ và áp xe tồn lưu.',
          paraclinicalItems: [
            {
              id: 'cls_s1',
              clinicalGroup: 'SURGICAL_DECISIVE',
              modality: 'IMAGING',
              title: 'Siêu âm bụng cấp cứu (Tiền phẫu)',
              performedAt: '20:45 26/11',
              conclusion: 'Hình ảnh ruột thừa viêm đường kính d = 9mm, thành dày, ấn đầu dò không xẹp, ít dịch HCP.',
              labRows: [],
              images: []
            },
            {
              id: 'cls_s2',
              clinicalGroup: 'SURGICAL_ABNORMAL',
              modality: 'LAB',
              title: 'Công thức máu (Tiền phẫu)',
              performedAt: '20:30 26/11',
              conclusion: 'Bạch cầu tăng cao 14.8 G/L, Neutrophil chiếm ưu thế 84%.',
              labRows: [
                { name: 'WBC', value: '14.8', ref: '4.0–10.0 G/L', flag: 'high' },
                { name: 'Neu%', value: '84.0', ref: '40–75 %', flag: 'high' },
                { name: 'Hb', value: '12.6', ref: '12.0–15.5 g/dL', flag: 'normal' }
              ],
              images: []
            },
            {
              id: 'cls_s3',
              clinicalGroup: 'SURGICAL_NORMAL',
              modality: 'LAB',
              title: 'Sinh hóa & Đông máu tiền phẫu',
              performedAt: '20:30 26/11',
              conclusion: 'Ure, Creatinin, AST/ALT, điện giải đồ và đông máu trong giới hạn bình thường.',
              labRows: [],
              images: []
            }
          ],
          finalDiagnosis: 'Hậu phẫu ngày 2 nội soi cắt ruột thừa — Diễn tiến ổn định.',
          treatment: 'Vận động sớm, ăn lỏng tăng dần, thay băng vết mổ cách ngày, kháng sinh dự phòng đủ liệu trình, dự kiến xuất viện ngày hậu phẫu 3.',
          prognosis: 'Gần: Tốt. Xa: Tốt, nguy cơ dính ruột thấp do mổ nội soi.',
          recordNotes: '• Hỏi thêm giải phẫu bệnh sau 1 tuần.\n• Lưu ý dặn dấu hiệu tái khám sớm: sốt, đau bụng tăng, vết mổ chảy dịch.',
          pinned: true,
          deletedAt: null,
          updatedAt: 'Hôm nay'
        },
        {
          id: 'ba_2',
          patient: 'TRẦN THỊ B.',
          specialty: 'Nội khoa',
          templateSubtype: 'NOI',
          status: 'Đang biện luận',
          folderId: null,
          subSpecialtyTags: ['Da liễu', 'Dị ứng'],
          hospitalName: 'BV Trường',
          specialtyExtra: 'Cơ địa dị ứng, viêm mũi dị ứng',
          legacySpecialtyData: [],
          admin: { age: '29 tuổi (1997)', sex: 'Nữ', ethnicity: 'Kinh', job: 'Giáo viên', address: 'Bình Thủy, Cần Thơ', admitTime: '09:00 28/11/2026', examTime: '14:00 28/11/2026' },
          chief: 'Mảng hồng ban ngứa rỉ dịch 2 cẳng chân 5 ngày',
          history: { onset: 'Ngứa nhiều nếp gấp khuỷu và cẳng chân, gãi gây trợt loét đóng mài vàng mật ong, rỉ dịch đục kèm sốt nhẹ 37.8°C.', preHospital: 'Tự bôi thuốc mỡ không rõ loại.', atAdmission: 'Tỉnh, T 37.8°C, sang thương rỉ dịch.', progression: 'Đang theo dõi ngày 1.', current: 'Còn ngứa nhiều về đêm.' },
          pastHistory: { internal: 'Viêm mũi dị ứng.', surgicalOb: 'Chưa.', allergy: 'Dị ứng hải sản.', habits: 'Không hút thuốc.', family: 'Mẹ bị hen phế quản.', epidemiology: 'Bình thường.' },
          organs: buildDefaultOrgans('NOI'),
          summary: 'Nữ 29 tuổi, cơ địa dị ứng, sang thương hồng ban trợt rỉ dịch đóng mài vàng mật ong 2 cẳng chân kèm sốt nhẹ và bạch cầu tăng.',
          diagnosis: 'Viêm da cơ địa bội nhiễm tụ cầu',
          diffDiagnosis: 'Viêm da tiếp xúc dị ứng bội nhiễm; Nấm da bội nhiễm.',
          reasoning: 'Cơ địa dị ứng cá nhân & gia đình + vị trí nếp gấp đặc trưng hướng đến viêm da cơ địa; mài vàng mật ong và sốt nhẹ gợi ý bội nhiễm tụ cầu/liên cầu.',
          paraclinicalItems: [],
          finalDiagnosis: 'Viêm da cơ địa bội nhiễm.',
          treatment: 'Kháng sinh uống phổ tụ cầu, kháng Histamin, chăm sóc tại chỗ dung dịch sát khuẩn nhẹ và dưỡng ẩm.',
          prognosis: 'Gần: Tốt. Xa: Dễ tái phát theo mùa.',
          recordNotes: 'Cần chụp thêm ảnh sang thương trước và sau 3 ngày điều trị.',
          pinned: true,
          deletedAt: null,
          updatedAt: 'Hôm nay'
        },
        {
          id: 'ba_5',
          patient: 'NGUYỄN THỊ E.',
          specialty: 'Sản khoa',
          templateSubtype: 'SAN_TIEN_SAN',
          status: 'Chờ giao ban',
          folderId: 'fld_thi',
          subSpecialtyTags: ['Sản bệnh'],
          hospitalName: 'BV Phụ sản',
          specialtyExtra: 'PARA 0000 • Thai 37 tuần 4 ngày, ngôi đầu',
          legacySpecialtyData: [],
          admin: { age: '27 tuổi (1999)', sex: 'Nữ', ethnicity: 'Kinh', job: 'Kế toán', address: 'Ô Môn, Cần Thơ (Chồng: 0988.xxx.xxx)', admitTime: '10:30 27/11/2026', examTime: '08:30 28/11/2026' },
          chief: 'Đau đầu, nhìn mờ và huyết áp tăng khi khám thai',
          pastHistory: { family: 'Mẹ tăng huyết áp.', internal: 'Chưa ghi nhận bệnh nội khoa, không sẹo mổ cũ tử cung.', gyn: 'Có kinh năm 14 tuổi, chu kỳ đều 30 ngày, không bệnh phụ khoa.', obPara: 'PARA 0000 (Con so).' },
          history: { pregnancy: 'Thai 37 tuần 4 ngày theo siêu âm 3 tháng đầu, tiêm đủ 2 mũi VAT, tăng 14 kg thai kỳ. Tuần 35 ghi nhận HA 140/90 mmHg.', labor: 'Sáng nhập viện nhức đầu vùng chẩm, nhìn mờ thoáng qua, chưa đau trằn bụng, chưa ra nhớt hồng/nước âm đạo.', current: 'Tỉnh, còn đau đầu nhẹ sau dùng hạ áp.' },
          organs: buildDefaultOrgans('SAN_TIEN_SAN'),
          summary: 'Sản phụ 27 tuổi, PARA 0000, thai 37 tuần 4 ngày ngôi đầu, HA 160/105 mmHg kèm đau đầu, nhìn mờ, protein niệu (+++).',
          diagnosis: 'Con so, thai 37 tuần 4 ngày ngôi đầu, chưa chuyển dạ / Tiền sản giật có dấu hiệu nặng',
          diffDiagnosis: 'Tăng huyết áp mạn ghép tiền sản giật.',
          reasoning: 'Tuổi thai > 20 tuần, HA ≥ 160/110 mmHg kèm triệu chứng thần kinh (đau đầu, nhìn mờ) và protein niệu (+++) thỏa tiêu chuẩn Tiền sản giật có dấu hiệu nặng. Thai đã đủ tháng (≥ 37 tuần) → có chỉ định chấm dứt thai kỳ sau khi ổn định huyết áp và dự phòng co giật.',
          paraclinicalItems: [
            { id: 'cls_ob1', clinicalGroup: 'DIAGNOSTIC', modality: 'FUNCTIONAL', title: 'Monitoring sản khoa (NST)', performedAt: '11:00 27/11', conclusion: 'Tim thai cơ bản 144 l/p, dao động nội tại 10–15 nhịp, có nhịp tăng, không nhịp giảm (Nhóm I).', labRows: [], images: [] }
          ],
          finalDiagnosis: 'Con so, thai 37 tuần 4 ngày ngôi đầu / Tiền sản giật có dấu hiệu nặng.',
          treatment: 'MgSO4 dự phòng sản giật, hạ áp Nicardipin/Nifedipin, đánh giá chỉ số Bishop để khởi phát chuyển dạ hoặc mổ lấy thai.',
          prognosis: 'Gần: Cần theo dõi sát sản giật, hội chứng HELLP và suy thai.',
          recordNotes: 'Nhớ kiểm tra phản xạ gân xương và lượng nước tiểu trước mỗi liều duy trì MgSO4.',
          pinned: false,
          deletedAt: null,
          updatedAt: 'Hôm qua'
        },
        {
          id: 'ba_6',
          patient: 'BÉ TRẦN MINH F.',
          specialty: 'Nhi khoa',
          templateSubtype: 'NHI',
          status: 'Đang hỏi bệnh',
          folderId: 'fld_truc',
          subSpecialtyTags: ['Nhi Hô hấp'],
          hospitalName: 'BV Nhi đồng',
          specialtyExtra: '11.2 kg • Tiêm chủng đủ theo lịch TCMR',
          legacySpecialtyData: [],
          admin: { age: '18 tháng tuổi', dob: '2025-05-20', sex: 'Nam', ethnicity: 'Kinh', address: 'Ninh Kiều, Cần Thơ', parents: 'Cha: Trần Văn X (32T, ĐH, Kỹ sư) • Mẹ: Lê Thị Y (30T, ĐH, Nhân viên)', admitTime: '16:00 27/11/2026', examTime: '09:00 28/11/2026' },
          chief: 'Ho khò khè, thở nhanh 2 ngày',
          history: { onset: 'Sổ mũi, ho khan 2 ngày trước, hôm nay thở nhanh, khò khè, bú kém hơn bình thường.', preHospital: 'Nhỏ mũi nước muối sinh lý tại nhà.', atAdmission: 'Tỉnh, CN 11.2 kg, CC 82 cm, NT 52 l/p, SpO2 94%.', progression: 'Ngày 1 đáp ứng tốt khí dung nước muối ưu trương.', current: 'Tỉnh, đỡ thở nhanh, bú được.' },
          pastHistory: { ob: 'Con thứ 1, PARA mẹ 1001, sinh thường đủ tháng 39 tuần, CNLS 3.2 kg, khóc ngay sau sinh.', nutrition: 'Bú mẹ hoàn toàn 6 tháng đầu, ăn dặm đủ nhóm chất.', dev: 'Biết đi vững, nói được từ đơn, phát triển phù hợp tuổi.', vaccine: 'Tiêm đủ chương trình TCMR + phế cầu.', disease: 'Chưa tiền sử khò khè trước đây, không dị ứng.', family: 'Không ai bị hen.', epidemiology: 'Anh họ ở nhà đang cảm cúm.' },
          organs: buildDefaultOrgans('NHI'),
          summary: 'Bệnh nhi nam 18 tháng tuổi vào viện vì ho khò khè, thở nhanh 52 l/p, rút lõm lồng ngực nhẹ, ran rít + ran ẩm 2 phổi, test nhanh RSV (+).',
          diagnosis: 'Viêm tiểu phế quản cấp mức độ trung bình',
          diffDiagnosis: 'Viêm phổi cộng đồng; Khò khè khởi phát do virus / Hen nhũ nhi.',
          reasoning: 'Trẻ < 2 tuổi, đợt khò khè đầu tiên khởi phát sau viêm long hô hấp trên, test RSV (+) phù hợp nhất với viêm tiểu phế quản cấp.',
          paraclinicalItems: [],
          finalDiagnosis: 'Viêm tiểu phế quản cấp do RSV mức độ trung bình.',
          treatment: 'Thông thoáng đường thở, bù dịch đường uống chia nhỏ cữ bú, theo dõi sát nhịp thở và SpO2. Hạ sốt Paracetamol 10–15 mg/kg/lần khi T ≥ 38.5°C.',
          prognosis: 'Gần: Tốt nếu không suy hô hấp tiến triển.',
          recordNotes: 'Kiểm tra công thức tính liều Paracetamol: 11.2 kg × 15 mg = 168 mg/lần.',
          pinned: false,
          deletedAt: null,
          updatedAt: 'Hôm nay'
        },
        {
          id: 'ba_trash_1',
          patient: 'BN HOÀNG VĂN G.',
          specialty: 'Nội khoa',
          templateSubtype: 'NOI',
          status: 'Đang hỏi bệnh',
          folderId: null,
          subSpecialtyTags: ['Nội Tiêu hóa'],
          hospitalName: 'BV Trường',
          specialtyExtra: 'Nhập nháp chưa hoàn thiện',
          legacySpecialtyData: [],
          admin: { age: '55 tuổi', sex: 'Nam' },
          chief: 'Đau thượng vị sau ăn',
          diagnosis: 'Viêm dạ dày cấp (bản nháp)',
          organs: buildDefaultOrgans('NOI'),
          paraclinicalItems: [],
          pinned: false,
          deletedAt: 'Hôm qua',
          updatedAt: '3 ngày trước'
        }
      ],
      notes: [
        { id: 'note_1', title: 'Tiếp cận khó thở cấp', tag: 'Nội Hô hấp', content: '1. Đánh giá ABC & dấu hiệu nguy kịch ngay (SpO2, tần số thở, co kéo cơ hô hấp phụ, tri giác).\n2. Phân nhóm nguyên nhân nhanh: Hô hấp (COPD/Hen, Viêm phổi, TKMP/TDMP, PE) vs Tim mạch (Phù phổi cấp, HC vành cấp, Chèn ép tim).\n3. CLS ưu tiên: SpO2/KMĐM, ECG, X-quang ngực tại giường.', updatedAt: 'Hôm nay' },
        { id: 'note_2', title: 'Đọc khí máu động mạch 5 bước', tag: 'Hồi sức - Cấp cứu', content: 'B1: pH (7.35–7.45) → B2: PaCO2 & HCO3- → B3: Tính bù trừ (Winter) → B4: Anion Gap (8–12) → B5: Delta-Delta & PaO2/FiO2.', updatedAt: 'Hôm qua' },
        { id: 'note_3', title: 'Lưu ý chỉnh liều Insulin (Thầy X)', tag: 'Nội tiết', content: '- Kiểm tra ĐH mao mạch 4 thời điểm trước khi chỉnh.\n- Không tăng quá 10–20% tổng liều mỗi 2–3 ngày.\n- Phân biệt Somogyi vs Dawn phenomenon.', updatedAt: '2 ngày trước' }
      ],
      schedule: [
        { id: 'sch_1', text: 'T4: Trình BA Nội (NGUYỄN VĂN A.)', done: false },
        { id: 'sch_2', text: 'T6: Thi thực hành lâm sàng', done: false },
        { id: 'sch_3', text: 'CN: Trực đêm khoa Nội Tổng Quát', done: false }
      ],
      flashcards: [
        { id: 'fc_1', topic: 'Hô hấp', front: 'Tiêu chuẩn Light phân biệt dịch thấm và dịch tiết màng phổi?', back: 'Dịch tiết (Exudate) khi thỏa ≥ 1 trong 3 tiêu chuẩn:\n1. Protein dịch / Protein huyết thanh > 0.5\n2. LDH dịch / LDH huyết thanh > 0.6\n3. LDH dịch > 2/3 giới hạn trên bình thường của LDH huyết thanh.\nKhông thỏa tiêu chuẩn nào → Dịch thấm (Transudate).' },
        { id: 'fc_2', topic: 'Tim mạch', front: 'Tam chứng Beck trong chèn ép tim cấp gồm những dấu hiệu nào?', back: '1. Tụt huyết áp (Hypotension)\n2. Tĩnh mạch cổ nổi\n3. Tiếng tim mờ, xa xăm.' },
        { id: 'fc_3', topic: 'Tiêu hóa - Gan mật', front: 'Tam chứng Charcot trong viêm đường mật cấp?', back: 'Đau hạ sườn phải → Sốt (kèm rét run) → Vàng da. Thêm Tụt HA + Rối loạn tri giác = Ngũ chứng Reynolds.' }
      ]
    };

    const LAB_REFERENCES = [
      { cat: 'Huyết học', name: 'Hemoglobin (Hb)', range: 'Nam: 13.5–17.5 | Nữ: 12.0–15.5', unit: 'g/dL' },
      { cat: 'Huyết học', name: 'Bạch cầu (WBC)', range: '4.0 – 10.0', unit: 'G/L' },
      { cat: 'Huyết học', name: 'Tiểu cầu (PLT)', range: '150 – 400', unit: 'G/L' },
      { cat: 'Sinh hóa', name: 'Glucose máu đói', range: '3.9 – 5.6 (70 – 100 mg/dL)', unit: 'mmol/L' },
      { cat: 'Sinh hóa', name: 'Creatinin máu', range: 'Nam: 62–106 | Nữ: 44–80', unit: 'µmol/L' },
      { cat: 'Sinh hóa', name: 'AST / ALT', range: '< 40 (Nam) | < 35 (Nữ)', unit: 'U/L' },
      { cat: 'Điện giải', name: 'Natri (Na+)', range: '135 – 145', unit: 'mmol/L' },
      { cat: 'Điện giải', name: 'Kali (K+)', range: '3.5 – 5.0', unit: 'mmol/L' },
      { cat: 'Khí máu', name: 'pH / PaCO2 / HCO3-', range: '7.35–7.45 | 35–45 mmHg | 22–26 mmol/L', unit: '' },
      { cat: 'Đông máu', name: 'INR / aPTT', range: '0.8 – 1.2 | 25 – 35 giây', unit: '' }
    ];

    const ICD10_LIST = [
      { code: 'I10', name: 'Tăng huyết áp vô căn (nguyên phát)', group: 'Tim mạch' },
      { code: 'I50.9', name: 'Suy tim, không đặc hiệu', group: 'Tim mạch' },
      { code: 'I63', name: 'Nhồi máu não', group: 'Thần kinh' },
      { code: 'J18.9', name: 'Viêm phổi, không đặc hiệu', group: 'Hô hấp' },
      { code: 'J44.1', name: 'COPD có đợt cấp', group: 'Hô hấp' },
      { code: 'E11', name: 'Đái tháo đường týp 2', group: 'Nội tiết' },
      { code: 'K35', name: 'Viêm ruột thừa cấp', group: 'Ngoại khoa' },
      { code: 'O14.1', name: 'Tiền sản giật nặng', group: 'Sản khoa' },
      { code: 'J21', name: 'Viêm tiểu phế quản cấp', group: 'Nhi khoa' }
    ];

    // Runtime state
    let state = loadState();
    let currentView = 'dashboard'; // 'dashboard' | 'cases' | 'record_detail' | 'notes' | 'scores' | 'library'
    let desktopSidebarHidden = (function() { try { return localStorage.getItem(SIDEBAR_PREF_KEY) === '1'; } catch (e) { return false; } })();
    let currentTheme = (function() { try { return localStorage.getItem(THEME_PREF_KEY) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } })();

    // Kho Bệnh án state
    let activeRailTarget = { type: 'specialty', value: mapRotationToSpecialty(state.rotation) };
    let caseViewMode = 'list';
    let caseFilterStatus = 'Tất cả';
    let caseFilterSubTag = 'Tất cả';
    let caseSearchQuery = '';
    let selectedCaseIds = new Set();
    let openMenuId = null;
    let draggingCaseId = null;

    // Full-screen Record Detail (/records/[id]) state
    let activeRecordId = null;
    let recordMode = 'read'; // 'read' | 'edit'
    let recordAnonymized = false;
    let recordTocCollapsed = false;
    let recordSubView = 'main'; // 'main' | 'reasoning' | 'cls'
    let recordNotesDrawerOpen = false;
    let highlightedClsId = null;
    let pedDoseCalc = { weight: '11.2', mgPerKg: '15' };

    // CLS Builder temp state
    let clsBuilderImages = [];
    let clsBuilderLabRows = [];

    // Lightbox state
    let lbState = { zoom: 1, rotate: 0, bright: 100, contrast: 100 };

    // Move & Folder modals
    let moveModalCaseIds = [];
    let moveModalTab = 'folder';
    let folderModalColor = FOLDER_COLORS[0];

    // Notes / Scores / Library
    let currentScoreTab = 'egfr';
    let currentLibraryTab = 'labs';
    let noteFilterTag = 'Tất cả';
    let noteSearchQuery = '';
    let labSearchQuery = '';
    let labCategoryFilter = 'Tất cả';
    let icdSearchQuery = '';
    let flashcardIndex = 0;
    let flashcardRevealed = false;
    let pendingConfirmAction = null;
    let mobileCasesRailOpen = false;
    let mobileScoresListOpen = false;
    let scoreSearchQuery = '';
    let scoreUsage = (function() {
      try {
        const raw = localStorage.getItem('htba_score_usage_v1');
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return { bisap: 1, gcs: 1, news2: 1 };
    })();
    let scoreValues = {};

    function normalizeSpecialty(val) {
      if (!val) return 'Nội khoa';
      const v = String(val).toLowerCase();
      if (v.includes('ngoại') || v.includes('ngoai')) return 'Ngoại khoa';
      if (v.includes('sản') || v.includes('san')) return 'Sản khoa';
      if (v.includes('nhi')) return 'Nhi khoa';
      return 'Nội khoa';
    }

    function mapRotationToSpecialty(rot) {
      return normalizeSpecialty((rot && (rot.short || rot.name)) || 'Nội khoa');
    }

    function removeAccents(str) {
      return String(str == null ? '' : str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
    }

    function cloneDefault() { return JSON.parse(JSON.stringify(DEFAULT_STATE)); }

    function migrateCaseRecord(c) {
      const spec = normalizeSpecialty(c.specialty);
      const subtype = SUBTYPE_META[c.templateSubtype] ? c.templateSubtype : getSpecialtyMeta(spec).defaultSubtype;
      return {
        id: c.id || ('ba_' + Date.now()),
        patient: c.patient || 'BN CHƯA ĐẶT TÊN',
        specialty: SUBTYPE_META[subtype].specialty,
        templateSubtype: subtype,
        status: c.status || 'Đang hỏi bệnh',
        folderId: c.folderId || null,
        subSpecialtyTags: Array.isArray(c.subSpecialtyTags) ? c.subSpecialtyTags : [],
        hospitalName: c.hospitalName || '',
        specialtyExtra: c.specialtyExtra || '',
        legacySpecialtyData: Array.isArray(c.legacySpecialtyData) ? c.legacySpecialtyData : [],
        admin: c.admin && typeof c.admin === 'object' ? c.admin : {},
        chief: c.chief || '',
        history: c.history && typeof c.history === 'object' ? c.history : { onset: typeof c.history === 'string' ? c.history : '' },
        pastHistory: c.pastHistory && typeof c.pastHistory === 'object' ? c.pastHistory : {},
        surgicalHistory: c.surgicalHistory && typeof c.surgicalHistory === 'object' ? c.surgicalHistory : {},
        postOpDay: c.postOpDay || '',
        organs: (function() {
          const list = (Array.isArray(c.organs) && c.organs.length ? c.organs : buildDefaultOrgans(subtype)).map(o => ({ ...o, title: String(o.title || '').replace(/^\d+(\.\d+)?\.?\s+/, '') }));
          if ((subtype === 'NGOAI_TIEN_PHAU' || subtype === 'NGOAI_HAU_PHAU') && !list.some(o => o.key === 'msk_surgical')) {
            const insertAt = Math.max(1, list.length - 1);
            list.splice(insertAt, 0, { key: 'msk_surgical', title: 'Cơ – Xương – Khớp', mode: 'msk_surgical', sub: { inspection: '', palpation: '', measurement: '', movement: '' } });
          }
          return list;
        })(),
        summary: c.summary || '',
        diagnosis: c.diagnosis || '',
        diffDiagnosis: c.diffDiagnosis || '',
        reasoning: c.reasoning || '',
        paraclinicalItems: Array.isArray(c.paraclinicalItems) ? c.paraclinicalItems : [],
        finalDiagnosis: c.finalDiagnosis || '',
        treatment: c.treatment || c.plan || '',
        prognosis: c.prognosis || '',
        recordNotes: c.recordNotes || '',
        pinned: !!c.pinned,
        deletedAt: c.deletedAt || null,
        updatedAt: c.updatedAt || 'Hôm nay'
      };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return cloneDefault();
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.cases)) return cloneDefault();
        return {
          rotation: parsed.rotation || DEFAULT_STATE.rotation,
          folders: Array.isArray(parsed.folders) ? parsed.folders : cloneDefault().folders,
          cases: parsed.cases.map(migrateCaseRecord),
          notes: parsed.notes || [],
          schedule: parsed.schedule || [],
          flashcards: parsed.flashcards && parsed.flashcards.length ? parsed.flashcards : cloneDefault().flashcards
        };
      } catch (e) {
        return cloneDefault();
      }
    }

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
      if (window.HTBA_Sync && typeof window.HTBA_Sync.schedulePush === 'function') {
        window.HTBA_Sync.schedulePush();
      }
    }

    function escapeHtml(str) {
      return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function stripHtml(str) {
      if (str == null) return '';
      return String(str)
        .replace(/<br\s*\/?>/gi, ' ')
        .replace(/<\/(?:div|p|li|tr)>/gi, ' ')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'")
        .replace(/\s+/g, ' ')
        .trim();
    }

    function sanitizeRichHtml(input) {
      if (input == null) return '';
      const raw = String(input);
      if (!/[<>]/.test(raw)) {
        return escapeHtml(raw).replace(/\n/g, '<br>');
      }
      const tpl = document.createElement('template');
      tpl.innerHTML = raw;
      const allowedTags = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'BR', 'DIV', 'P', 'SPAN', 'FONT', 'MARK', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'UL', 'OL', 'LI']);
      function cleanNode(node) {
        if (node.nodeType === 3) return document.createTextNode(node.nodeValue || '');
        if (node.nodeType !== 1) return document.createDocumentFragment();
        const tag = node.tagName.toUpperCase();
        if (!allowedTags.has(tag)) {
          const frag = document.createDocumentFragment();
          Array.from(node.childNodes).forEach(ch => frag.appendChild(cleanNode(ch)));
          return frag;
        }
        const el = document.createElement(tag === 'FONT' ? 'span' : tag.toLowerCase());
        if (tag === 'FONT' && node.getAttribute('color')) {
          el.style.color = node.getAttribute('color');
        }
        if (node.style) {
          if (node.style.color) el.style.color = node.style.color;
          if (node.style.backgroundColor) {
            el.style.backgroundColor = node.style.backgroundColor;
            el.style.padding = '0 2px';
            el.style.borderRadius = '3px';
          }
          if (node.style.fontWeight) el.style.fontWeight = node.style.fontWeight;
          if (node.style.fontStyle) el.style.fontStyle = node.style.fontStyle;
          if (node.style.textDecoration) el.style.textDecoration = node.style.textDecoration;
        }
        Array.from(node.childNodes).forEach(ch => el.appendChild(cleanNode(ch)));
        return el;
      }
      const wrap = document.createElement('div');
      Array.from(tpl.content.childNodes).forEach(ch => wrap.appendChild(cleanNode(ch)));
      return wrap.innerHTML;
    }

    let savedRichRange = null;
    let savedRichEditor = null;
    let activeEditorContext = { type: 'general', organIdx: null }; // 'organ' | 'summary' | 'reasoning' | 'treatment' | 'general'
    let openFmtPopover = null; // null | 'symbols' | 'colors'

    function isNodeInsideRichEditor(node) {
      let cur = node && node.nodeType === 3 ? node.parentElement : node;
      while (cur) {
        if (cur.classList && cur.classList.contains('rich-editor')) return cur;
        cur = cur.parentElement;
      }
      return null;
    }

    function setActiveEditorContext(el) {
      if (!el) return;
      const ctx = el.getAttribute('data-ctx') || 'general';
      const oIdx = el.getAttribute('data-organ-idx');
      const next = { type: ctx, organIdx: oIdx !== null && oIdx !== '' ? parseInt(oIdx, 10) : null };
      if (activeEditorContext.type !== next.type || activeEditorContext.organIdx !== next.organIdx) {
        activeEditorContext = next;
        updateContextualRightSlot();
      }
    }

    function updateContextualRightSlot() {
      const slot = document.getElementById('contextualDockSlot');
      if (!slot) return;
      const rec = getRecordById(activeRecordId);
      if (activeEditorContext.type === 'organ' && activeEditorContext.organIdx !== null && rec && rec.organs[activeEditorContext.organIdx]) {
        const orgName = rec.organs[activeEditorContext.organIdx].title.split(' (')[0];
        slot.innerHTML = `<button type="button" onmousedown="event.preventDefault(); fillOrganNormal(${activeEditorContext.organIdx});" class="inline-flex h-8 max-w-[160px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200 bg-emerald-50 px-3 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100" title="Điền mẫu bình thường cho ${escapeHtml(orgName)}"><i data-lucide="sparkles" class="h-3.5 w-3.5 shrink-0"></i><span class="truncate">Mẫu ${escapeHtml(orgName)}</span></button>`;
      } else if (activeEditorContext.type === 'summary') {
        slot.innerHTML = `<button type="button" onmousedown="event.preventDefault(); openGatherSymptomsModal();" class="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-3 text-xs font-bold text-sky-700 transition hover:bg-sky-100"><i data-lucide="list-plus" class="h-3.5 w-3.5 shrink-0"></i><span>Gom triệu chứng</span></button>`;
      } else if (activeEditorContext.type === 'reasoning') {
        slot.innerHTML = `<div class="flex shrink-0 items-center gap-1"><button type="button" onmousedown="event.preventDefault(); runSlashCommand('diem');" class="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-violet-200 bg-violet-50 px-2.5 text-xs font-bold text-violet-700 transition hover:bg-violet-100"><i data-lucide="calculator" class="h-3.5 w-3.5 shrink-0"></i><span>Thang điểm</span></button><button type="button" onmousedown="event.preventDefault(); runSlashCommand('cls');" class="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-2.5 text-xs font-bold text-sky-700 transition hover:bg-sky-100"><i data-lucide="microscope" class="h-3.5 w-3.5 shrink-0"></i><span>Gắn CLS</span></button></div>`;
      } else if (activeEditorContext.type === 'treatment') {
        slot.innerHTML = `<div class="flex shrink-0 items-center gap-1"><button type="button" onmousedown="event.preventDefault(); insertMedicalSymbol('\n- Y lệnh: ');" class="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-2.5 text-xs font-bold text-sky-700 transition hover:bg-sky-100">+ Y lệnh</button><button type="button" onmousedown="event.preventDefault(); insertMedicalSymbol(' (liều ... mg/kg/ngày) ');" class="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-emerald-200 bg-emerald-50 px-2.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100">mg/kg</button></div>`;
      } else {
        slot.innerHTML = `<button type="button" onmousedown="event.preventDefault(); openSlashMenuWithQuery('');" class="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-600 transition hover:border-sky-300 hover:text-sky-700">/ Lệnh nhanh</button>`;
      }
      refreshIcons();
    }

    function triggerContextualAction() {
      if (activeEditorContext.type === 'organ' && activeEditorContext.organIdx !== null) {
        fillOrganNormal(activeEditorContext.organIdx);
      } else if (activeEditorContext.type === 'summary') {
        openGatherSymptomsModal();
      } else if (activeEditorContext.type === 'reasoning') {
        runSlashCommand('cls');
      } else {
        toggleSlashMenuAtCursor();
      }
    }

    function updateRichSelectionState() {
      const sel = window.getSelection && window.getSelection();
      const floatBar = document.getElementById('floatingFormatBar');
      if (!sel || sel.rangeCount === 0) {
        if (floatBar) { floatBar.classList.add('hidden'); floatBar.classList.remove('flex'); }
        return;
      }
      const range = sel.getRangeAt(0);
      const editor = isNodeInsideRichEditor(range.commonAncestorContainer);
      if (!editor) {
        if (floatBar) { floatBar.classList.add('hidden'); floatBar.classList.remove('flex'); }
        return;
      }
      savedRichRange = range.cloneRange();
      savedRichEditor = editor;
      setActiveEditorContext(editor);

      // Subtle active state (bg-slate-100 text-teal-700) on Unified Pill Dock
      try {
        [['fmtBtnBold', 'bold'], ['fmtBtnItalic', 'italic'], ['fmtBtnUnderline', 'underline']].forEach(([id, cmd]) => {
          const btn = document.getElementById(id);
          if (!btn) return;
          const active = document.queryCommandState(cmd);
          btn.classList.toggle('bg-teal-50', active);
          btn.classList.toggle('text-teal-700', active);
          btn.classList.toggle('border-teal-300', active);
        });
      } catch (e) {}

      // Show Layer 1 Bubble Menu on Desktop/iPad (>= 640px) ONLY; disabled on Phone (<640px) to avoid Copy/Paste collision
      if (floatBar) {
        if (window.innerWidth >= 640 && !range.collapsed && String(sel.toString()).trim().length > 0) {
          const rect = range.getBoundingClientRect();
          floatBar.classList.remove('hidden');
          floatBar.classList.add('flex');
          const barW = floatBar.offsetWidth || 340;
          const left = Math.max(10, Math.min(window.innerWidth - barW - 10, rect.left + (rect.width / 2) - (barW / 2)));
          const top = rect.top > 64 ? (rect.top - 46) : (rect.bottom + 10);
          floatBar.style.left = left + 'px';
          floatBar.style.top = top + 'px';
        } else {
          floatBar.classList.add('hidden');
          floatBar.classList.remove('flex');
        }
      }
    }

    document.addEventListener('selectionchange', updateRichSelectionState);

    function restoreRichSelection() {
      if (savedRichEditor && savedRichRange) {
        savedRichEditor.focus({ preventScroll: true });
        const sel = window.getSelection && window.getSelection();
        if (sel) { sel.removeAllRanges(); sel.addRange(savedRichRange); }
        return savedRichEditor;
      }
      const active = document.activeElement;
      return (active && active.isContentEditable) ? active : null;
    }

    function applyRichFormat(cmd, value) {
      const editor = restoreRichSelection();
      if (!editor) {
        showToast('Hãy chạm vào ô nội dung bệnh án trước khi định dạng');
        return;
      }
      try { document.execCommand('styleWithCSS', false, true); } catch (e) {}
      try {
        if (cmd === 'hiliteColor') {
          if (!document.execCommand('hiliteColor', false, value)) document.execCommand('backColor', false, value);
        } else if (cmd === 'insertBullet') {
          document.execCommand('insertText', false, '\n- ');
        } else if (cmd === 'insertNumbered') {
          document.execCommand('insertText', false, '\n1. ');
        } else if (cmd === 'insertTable') {
          const tblHtml = '<table><thead><tr><th>Tiêu chí / Thời điểm</th><th>Ghi nhận</th><th>Ghi chú</th></tr></thead><tbody><tr><td>...</td><td>...</td><td>...</td></tr></tbody></table><br>';
          document.execCommand('insertHTML', false, tblHtml);
        } else {
          document.execCommand(cmd, false, value || null);
        }
      } catch (e) {}
      closeFmtPopovers();
      editor.dispatchEvent(new Event('input', { bubbles: true }));
      updateRichSelectionState();
    }

    function insertMedicalSymbol(sym) {
      const editor = restoreRichSelection();
      if (!editor) { showToast('Hãy đặt con trỏ vào ô nhập liệu trước'); return; }
      try { document.execCommand('insertText', false, sym); } catch (e) {}
      closeFmtPopovers();
      editor.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function saveSelectionAsPearl() {
      const sel = window.getSelection && window.getSelection();
      const txt = sel ? String(sel.toString()).trim() : '';
      const rec = getRecordById(activeRecordId);
      if (!txt || !rec) return;
      rec.recordNotes = (rec.recordNotes ? rec.recordNotes + '\n' : '') + '• ⚡ ' + txt;
      saveState();
      showToast('Đã lưu đoạn chọn vào Ghi chú riêng của bệnh án');
    }

    function toggleFmtPopover(which) {
      openFmtPopover = (openFmtPopover === which) ? null : which;
      const pSym = document.getElementById('fmtPopSymbols');
      const pCol = document.getElementById('fmtPopColors');
      if (pSym) pSym.classList.toggle('hidden', openFmtPopover !== 'symbols');
      if (pCol) pCol.classList.toggle('hidden', openFmtPopover !== 'colors');
    }

    function closeFmtPopovers() {
      openFmtPopover = null;
      const pSym = document.getElementById('fmtPopSymbols');
      const pCol = document.getElementById('fmtPopColors');
      if (pSym) pSym.classList.add('hidden');
      if (pCol) pCol.classList.add('hidden');
    }

    // Layer 3: Dynamic Live-Filtering Slash Menu (/, /bang, /tieude, /cls, /glasgow, /curb65, /egfr, /meld...)
    let currentSlashMatches = [];

    function getSlashTokenBeforeCursor() {
      const sel = window.getSelection && window.getSelection();
      if (!sel || sel.rangeCount === 0) return null;
      const r = sel.getRangeAt(0);
      if (r.startContainer.nodeType !== 3) return null;
      const textBefore = r.startContainer.nodeValue.slice(0, r.startOffset);
      const m = textBefore.match(/(?:^|\s)\/([^\s\/]*)$/);
      if (!m) return null;
      return { query: m[1], length: m[1].length + 1, node: r.startContainer, offset: r.startOffset };
    }

    function buildSlashMatches(rawQuery) {
      const q = removeAccents((rawQuery || '').trim());
      const base = [
        { kind: 'cmd', id: 'bang', cmd: '/bang', title: 'Chèn bảng gọn', sub: 'So sánh chẩn đoán hoặc theo dõi sinh hiệu', badge: '⊞' },
        { kind: 'cmd', id: 'tieude', cmd: '/tieude', title: 'Đề mục con', sub: 'Tạo đề mục in đậm trong Bệnh sử / Biện luận', badge: 'H' },
        { kind: 'cmd', id: 'cls', cmd: '/cls', title: 'Trích dẫn kết luận CLS', sub: 'Chèn nhanh kết luận CLS của ca bệnh này', badge: '🔬' }
      ];
      const scoreCmds = Object.entries(SCORES).map(([id, sc]) => {
        const slug = removeAccents(sc.name).replace(/[^a-z0-9]+/g, '');
        return {
          kind: 'score',
          id: id,
          cmd: '/' + id,
          title: sc.name,
          sub: sc.cat + ' • ' + sc.desc,
          searchKey: removeAccents(id + ' ' + slug + ' ' + sc.name + ' ' + sc.cat + ' diem thangdiem'),
          badge: '📊'
        };
      });

      if (!q) {
        return [...base, ...scoreCmds.slice(0, 6)];
      }
      if (q === 'diem' || q === 'thangdiem') {
        return scoreCmds;
      }
      const matchedBase = base.filter(b => removeAccents(b.id + ' ' + b.title + ' ' + b.sub).includes(q));
      const matchedScores = scoreCmds.filter(sc => sc.searchKey.includes(q));
      return [...matchedBase, ...matchedScores].slice(0, 12);
    }

    function openSlashMenuWithQuery(query) {
      const menu = document.getElementById('slashMenu');
      if (!menu) return;
      currentSlashMatches = buildSlashMatches(query);
      if (currentSlashMatches.length === 0) {
        menu.classList.add('hidden');
        return;
      }
      menu.innerHTML = `
        <div class="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          ${query ? `Lệnh khớp "/${escapeHtml(query)}" (Enter để chèn)` : 'Gõ /tên-thang-điểm (VD: /glasgow, /curb65, /egfr...)'}
        </div>
        ${currentSlashMatches.map((m, idx) => `
          <button type="button" onmousedown="event.preventDefault(); executeSlashMatch(${idx});" class="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${idx===0?'bg-sky-50':'hover:bg-slate-50'}">
            <div class="min-w-0">
              <div class="truncate font-bold text-slate-900"><span class="text-sky-700">${escapeHtml(m.cmd)}</span> — ${escapeHtml(m.title)}</div>
              <div class="truncate text-[11px] text-slate-500">${escapeHtml(m.sub)}</div>
            </div>
            <span class="shrink-0 text-slate-400">${m.badge}</span>
          </button>
        `).join('')}
      `;

      const sel = window.getSelection && window.getSelection();
      let left = Math.max(16, (window.innerWidth / 2) - 160), top = 140;
      if (sel && sel.rangeCount > 0) {
        const rect = sel.getRangeAt(0).getBoundingClientRect();
        if (rect.top > 0 || rect.left > 0) {
          left = Math.max(12, Math.min(window.innerWidth - 332, rect.left));
          top = rect.bottom + 260 > window.innerHeight ? Math.max(70, rect.top - 260) : (rect.bottom + 8);
        }
      }
      menu.style.left = left + 'px';
      menu.style.top = top + 'px';
      menu.classList.remove('hidden');
    }

    function toggleSlashMenuAtCursor() {
      const menu = document.getElementById('slashMenu');
      if (!menu) return;
      if (!menu.classList.contains('hidden')) menu.classList.add('hidden');
      else openSlashMenuWithQuery('');
    }

    function closeSlashMenu() {
      const menu = document.getElementById('slashMenu');
      if (menu) menu.classList.add('hidden');
      currentSlashMatches = [];
    }

    function deleteSlashTokenBeforeCursor() {
      const tok = getSlashTokenBeforeCursor();
      if (!tok) return;
      try {
        const delR = document.createRange();
        delR.setStart(tok.node, tok.offset - tok.length);
        delR.setEnd(tok.node, tok.offset);
        delR.deleteContents();
      } catch (e) {}
    }

    function executeSlashMatch(idx) {
      const item = currentSlashMatches[idx];
      closeSlashMenu();
      if (!item) return;
      const editor = restoreRichSelection();
      if (!editor) { showToast('Hãy đặt con trỏ vào ô nhập trước'); return; }
      deleteSlashTokenBeforeCursor();

      if (item.kind === 'score') {
        const sc = SCORES[item.id];
        const out = computeScoreOutput(item.id);
        insertMedicalSymbol(` [${sc.name}: ${out.display} — ${out.label}] `);
        showToast('Đã chèn thang điểm ' + sc.name);
        return;
      }
      runSlashCommand(item.id);
    }

    function runSlashCommand(cmd) {
      closeSlashMenu();
      const editor = restoreRichSelection();
      if (!editor) { showToast('Hãy đặt con trỏ vào ô nhập trước'); return; }
      const rec = getRecordById(activeRecordId);
      deleteSlashTokenBeforeCursor();

      if (cmd === 'bang') {
        applyRichFormat('insertTable');
        showToast('Đã chèn bảng gọn');
      } else if (cmd === 'tieude') {
        try { document.execCommand('insertHTML', false, '<br><b><u>ĐỀ MỤC CON:</u></b> '); } catch (e) {}
        editor.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (cmd === 'diem') {
        openSlashMenuWithQuery('diem');
      } else if (cmd === 'cls') {
        const items = (rec && rec.paraclinicalItems) || [];
        if (items.length === 0) {
          insertMedicalSymbol(' [Chưa có kết quả CLS — thêm tại mục 🔬 CLS] ');
        } else {
          const snippet = items.map(i => `• ${i.title}: ${i.conclusion}`).join('\n');
          insertMedicalSymbol('\n' + snippet + '\n');
          showToast('Đã trích dẫn ' + items.length + ' kết luận CLS');
        }
      }
    }

    // Gather Symptoms Modal (Contextual for Tóm tắt bệnh án)
    function openGatherSymptomsModal() {
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      const list = document.getElementById('gatherSymptomsList');
      const entries = [];
      (rec.organs || []).forEach(o => {
        let txt = '';
        if (o.mode === 'quad' && o.quad) txt = Object.values(o.quad).filter(Boolean).join('; ');
        else if (o.sub) txt = Object.values(o.sub).filter(Boolean).join('; ');
        else txt = o.value || '';
        const plain = txt.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (plain) entries.push({ title: o.title.split(' (')[0], text: plain });
      });
      list.innerHTML = entries.length ? entries.map((e, i) => `
        <label class="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 p-2.5 hover:bg-sky-50/50">
          <input type="checkbox" class="gather-chk mt-0.5 h-4 w-4 rounded text-sky-600" data-text="${escapeHtml(e.title + ': ' + e.text)}" checked />
          <div><div class="font-bold text-slate-900">${escapeHtml(e.title)}</div><div class="line-clamp-2 text-slate-600">${escapeHtml(e.text)}</div></div>
        </label>
      `).join('') : '<p class="py-6 text-center text-slate-400">Chưa có dữ liệu ở phần Khám lâm sàng để gom.</p>';
      const m = document.getElementById('gatherSymptomsModal');
      m.classList.remove('hidden'); m.classList.add('flex');
    }

    function closeGatherSymptomsModal() {
      const m = document.getElementById('gatherSymptomsModal');
      m.classList.add('hidden'); m.classList.remove('flex');
    }

    function commitGatheredSymptoms() {
      const checked = Array.from(document.querySelectorAll('.gather-chk:checked')).map(el => '- ' + el.getAttribute('data-text'));
      closeGatherSymptomsModal();
      if (!checked.length) return;
      insertMedicalSymbol('\n' + checked.join('\n'));
      showToast('Đã gom ' + checked.length + ' mục vào Tóm tắt bệnh án');
    }

    // Live-filter Slash Menu as user types /glasgow, /curb65, /egfr, /meld, /news2...
    document.addEventListener('keyup', e => {
      if (e.key === 'Escape') { closeSlashMenu(); closeFmtPopovers(); return; }
      if (e.key === 'Enter' || e.key === 'ArrowUp' || e.key === 'ArrowDown') return;
      const active = document.activeElement;
      if (active && active.classList && active.classList.contains('rich-editor')) {
        const tok = getSlashTokenBeforeCursor();
        if (tok) openSlashMenuWithQuery(tok.query);
        else closeSlashMenu();
      }
    });

    // Enter selects the top matching slash command when Slash Menu is open
    document.addEventListener('keydown', e => {
      const menu = document.getElementById('slashMenu');
      if (e.key === 'Enter' && menu && !menu.classList.contains('hidden') && currentSlashMatches.length > 0) {
        e.preventDefault();
        executeSlashMatch(0);
      }
    });

    function initFormatDockSymbols() {
      const grid = document.getElementById('fmtPopSymbolsGrid');
      if (!grid) return;
      const symbols = ['↑', '↓', '→', '±', '≥', '≤', '°C', 'SpO₂', 'µmol/L', '×10⁹/L'];
      grid.innerHTML = symbols.map(sym => `<button type="button" onmousedown="event.preventDefault(); insertMedicalSymbol('${sym}');" class="rounded-lg border border-slate-200 bg-slate-50 py-1.5 text-xs font-bold text-slate-800 hover:border-sky-400 hover:bg-sky-50">${sym}</button>`).join('');
    }

    function maskName(name) {
      if (!recordAnonymized || !name) return name || '';
      const words = name.trim().split(/\s+/);
      if (words.length <= 1) return name[0] + '.';
      return words.map(w => w[0].toUpperCase() + '.').join('');
    }

    function maskSensitive(text) {
      if (!recordAnonymized) return text || '';
      return '••• (Đã ẩn danh) •••';
    }

    function formatPediatricAge(dobStr) {
      if (!dobStr) return '';
      const dob = new Date(dobStr);
      if (isNaN(dob.getTime())) return '';
      const now = new Date();
      const diffDays = Math.max(0, Math.floor((now - dob) / 86400000));
      if (diffDays < 60) return diffDays + ' ngày tuổi';
      const months = Math.floor(diffDays / 30.4375);
      if (months < 60) return months + ' tháng tuổi';
      return Math.floor(months / 12) + ' tuổi';
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-4');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-4');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, 2600);
    }

    function getStatusBadgeClass(status) {
      switch (status) {
        case 'Chờ giao ban': return 'bg-amber-100 text-amber-800 border-amber-200';
        case 'Đang hỏi bệnh': return 'bg-sky-100 text-sky-800 border-sky-200';
        case 'Đang biện luận': return 'bg-violet-100 text-violet-800 border-violet-200';
        case 'Đang theo dõi': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
        case 'Đã trình': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
        default: return 'bg-slate-100 text-slate-700 border-slate-200';
      }
    }

    function getActiveCases() { return state.cases.filter(c => !c.deletedAt); }
    function getTrashedCases() { return state.cases.filter(c => !!c.deletedAt); }
    function getFolderById(id) { return id ? (state.folders.find(f => f.id === id) || null) : null; }
    function getSpecialtyMeta(specId) { return MAIN_SPECIALTIES.find(s => s.id === specId) || MAIN_SPECIALTIES[0]; }
    function getRecordById(id) { return state.cases.find(c => c.id === id) || null; }

    function refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
    }

    function updateAutocompleteDatalists() {
      const subs = Array.from(new Set(['Nội Thần kinh', 'Tim mạch', 'Nội Hô hấp', 'Da liễu', 'Dị ứng', 'Mắt', 'TMH', 'RHM', 'Tâm thần', 'Chấn thương chỉnh hình', 'Ngoại Tiêu hóa', 'Sản bệnh', 'Nhi Hô hấp', ...state.cases.flatMap(c => c.subSpecialtyTags || [])]));
      const hosps = Array.from(new Set(['BV ĐK TP', 'BV Trường', 'BV Phụ sản', 'BV Nhi đồng', ...state.cases.map(c => c.hospitalName).filter(Boolean)]));
      const dl1 = document.getElementById('globalSubTagsList');
      const dl2 = document.getElementById('globalHospitalsList');
      if (dl1) dl1.innerHTML = subs.map(x => `<option value="${escapeHtml(x)}"></option>`).join('');
      if (dl2) dl2.innerHTML = hosps.map(x => `<option value="${escapeHtml(x)}"></option>`).join('');
    }

    function updateBulkBar() {
      const bar = document.getElementById('bulkBar');
      const badge = document.getElementById('bulkCountBadge');
      if (!bar || !badge) return;
      const show = currentView === 'cases' && activeRailTarget.type !== 'trash' && selectedCaseIds.size > 0;
      badge.textContent = String(selectedCaseIds.size);
      bar.classList.toggle('hidden', !show);
      bar.classList.toggle('flex', show);
    }

    function updateShellMeta() {
      const caseBadge = document.getElementById('sidebarCaseCount');
      const noteBadge = document.getElementById('sidebarNoteCount');
      const rotBadge = document.getElementById('headerRotationBadge');
      if (caseBadge) caseBadge.textContent = String(getActiveCases().length);
      if (noteBadge) noteBadge.textContent = String(state.notes.length);
      if (rotBadge) rotBadge.textContent = 'Đợt: ' + state.rotation.short;

      const navKey = currentView === 'record_detail' ? 'cases' : currentView;
      document.querySelectorAll('.nav-item').forEach(btn => {
        const active = btn.getAttribute('data-nav') === navKey;
        btn.className = 'nav-item flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ' +
          (active ? 'bg-sky-50 text-sky-700 font-semibold' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900');
      });
      document.querySelectorAll('.mnav-item').forEach(btn => {
        const active = btn.getAttribute('data-mnav') === navKey;
        btn.className = 'mnav-item flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium ' +
          (active ? 'text-sky-600 font-semibold' : 'text-slate-500');
      });
      updateBulkBar();
      updateRecordEditFab();
      updateRecordEdgeTabs();
      const mobAcc = document.getElementById('mobileAccessoryBar');
      const mobNav = document.getElementById('mobileBottomNav');
      const deskDock = document.getElementById('unifiedFormatDock');
      const isEditingRec = currentView === 'record_detail' && ((recordSubView === 'main' && recordMode === 'edit') || recordSubView === 'reasoning') && !recordNotesDrawerOpen;
      if (mobAcc) { mobAcc.classList.toggle('hidden', !isEditingRec); mobAcc.classList.toggle('flex', isEditingRec); }
      if (mobNav) { mobNav.classList.toggle('hidden', isEditingRec && window.innerWidth < 640); }
      if (deskDock) {
        deskDock.classList.toggle('sm:flex', isEditingRec);
        deskDock.classList.toggle('hidden', true);
      }
    }

    let lastFabScrollY = 0;
    function updateRecordEditFab() {
      const fab = document.getElementById('recordEditFab');
      if (!fab) return;
      const shouldShow = currentView === 'record_detail' && recordSubView === 'main' && !recordNotesDrawerOpen;
      fab.classList.toggle('hidden', !shouldShow);
      fab.classList.toggle('flex', shouldShow);
      if (!shouldShow) return;
      fab.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
      if (recordMode === 'edit') {
        fab.classList.remove('bg-slate-900', 'hover:bg-slate-800');
        fab.classList.add('bg-emerald-600', 'hover:bg-emerald-700');
        fab.innerHTML = '<i data-lucide="check" class="h-6 w-6"></i>';
        fab.title = 'Hoàn tất sửa (chuyển về chế độ Đọc)';
        fab.setAttribute('aria-label', 'Hoàn tất sửa');
      } else {
        fab.classList.remove('bg-emerald-600', 'hover:bg-emerald-700');
        fab.classList.add('bg-slate-900', 'hover:bg-slate-800');
        fab.innerHTML = '<i data-lucide="pencil" class="h-5 w-5"></i>';
        fab.title = 'Chỉnh sửa bệnh án';
        fab.setAttribute('aria-label', 'Chỉnh sửa bệnh án');
      }
      refreshIcons();
    }

    function toggleRecordEditModeFromFab() {
      if (currentView !== 'record_detail') return;
      recordMode = (recordMode === 'edit') ? 'read' : 'edit';
      renderApp();
      showToast(recordMode === 'edit' ? 'Đã bật chế độ Sửa bệnh án' : 'Đã chuyển về chế độ Đọc');
    }

    function updateRecordEdgeTabs() {
      const wrap = document.getElementById('recordEdgeTabs');
      if (!wrap) return;
      const inRecord = currentView === 'record_detail' && !recordNotesDrawerOpen;
      const tb = document.getElementById('recordTopToolbar');
      const scrolledPast = tb ? (tb.getBoundingClientRect().bottom < 68) : false;
      const show = inRecord && scrolledPast;

      wrap.classList.toggle('translate-x-full', !show);
      wrap.classList.toggle('translate-x-0', show);
      wrap.classList.toggle('pointer-events-none', !show);
      wrap.classList.toggle('pointer-events-auto', show);

      if (!inRecord) return;
      const rec = getRecordById(activeRecordId);
      const clsCount = rec && Array.isArray(rec.paraclinicalItems) ? rec.paraclinicalItems.length : 0;
      const badge = document.getElementById('edgeTabClsBadge');
      if (badge) {
        badge.textContent = String(clsCount);
        badge.classList.toggle('hidden', clsCount === 0);
      }

      const tR = document.getElementById('edgeTabReasoning');
      const tC = document.getElementById('edgeTabCls');
      if (tR) {
        const actR = recordSubView === 'reasoning';
        tR.className = 'flex h-11 w-11 items-center justify-center rounded-l-2xl border border-r-0 shadow-md backdrop-blur-sm transition hover:w-12 ' +
          (actR ? 'border-violet-600 bg-violet-600 text-white' : 'border-violet-200 bg-violet-50/95 text-violet-700 hover:bg-violet-100');
      }
      if (tC) {
        const actC = recordSubView === 'cls';
        tC.className = 'relative flex h-11 w-11 items-center justify-center rounded-l-2xl border border-r-0 shadow-md backdrop-blur-sm transition hover:w-12 ' +
          (actC ? 'border-sky-600 bg-sky-600 text-white' : 'border-sky-200 bg-sky-50/95 text-sky-700 hover:bg-sky-100');
      }
    }

    window.addEventListener('scroll', () => {
      updateRecordEdgeTabs();
      const fab = document.getElementById('recordEditFab');
      if (!fab || fab.classList.contains('hidden')) return;
      const y = window.scrollY || window.pageYOffset || 0;
      if (y < 80 || y < lastFabScrollY - 8) {
        fab.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
      } else if (y > lastFabScrollY + 14) {
        fab.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
      }
      lastFabScrollY = y;
    }, { passive: true });

    function navigate(view, subTab) {
      if (window.__IS_RECORD_PAGE__ && view !== 'record_detail') {
        const hash = view + (subTab ? ':' + subTab : '');
        window.location.href = './index.html#' + encodeURIComponent(hash);
        return;
      }
      currentView = view;
      openMenuId = null;
      if (view !== 'record_detail') closeRecordNotesDrawer();
      if (view === 'scores' && subTab) currentScoreTab = subTab;
      if (view === 'library' && subTab) currentLibraryTab = subTab;
      if (view !== 'cases') selectedCaseIds.clear();
      closeMobileDrawer();
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openRecordPage(id, mode) {
      const rec = getRecordById(id);
      if (!rec) return;
      // Nếu đang ở index.html trên GitHub Pages / máy chủ web -> mở trang riêng record.html?id=... để F5 không lỗi 404
      if (!window.__IS_RECORD_PAGE__ && (location.protocol === 'https:' || location.protocol === 'http:')) {
        const target = './record.html?id=' + encodeURIComponent(id) + (mode === 'edit' ? '&mode=edit' : '');
        window.location.href = target;
        return;
      }
      activeRecordId = id;
      recordMode = mode || 'read';
      recordSubView = 'main';
      activeEditorContext = { type: 'general', organIdx: null };
      savedRichRange = null;
      savedRichEditor = null;
      closeFmtPopovers();
      closeSlashMenu();
      const fb = document.getElementById('floatingFormatBar');
      if (fb) { fb.classList.add('hidden'); fb.classList.remove('flex'); }
      closeRecordNotesDrawer();
      highlightedClsId = null;
      currentView = 'record_detail';
      openMenuId = null;
      closeMobileDrawer();
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openNewRecordPicker() {
      closeMobileDrawer();
      const m = document.getElementById('templatePickerModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeNewRecordPicker() {
      const m = document.getElementById('templatePickerModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function createNewRecord(subtype) {
      closeNewRecordPicker();
      const meta = SUBTYPE_META[subtype] || SUBTYPE_META.NOI;
      const newRec = migrateCaseRecord({
        id: 'ba_' + Date.now(),
        patient: 'BỆNH NHÂN MỚI',
        specialty: meta.specialty,
        templateSubtype: subtype,
        status: 'Đang hỏi bệnh',
        folderId: activeRailTarget.type === 'folder' ? activeRailTarget.value : null,
        organs: buildDefaultOrgans(subtype),
        pinned: true,
        updatedAt: 'Vừa xong'
      });
      state.cases.unshift(newRec);
      saveState();
      openRecordPage(newRec.id, 'edit');
      showToast('Đã tạo mới mẫu ' + meta.label);
    }

    function openMobileDrawer() {
      document.getElementById('sidebar').classList.remove('-translate-x-full');
      document.getElementById('mobileDrawerBackdrop').classList.remove('hidden');
    }
    function closeMobileDrawer() {
      document.getElementById('sidebar').classList.add('-translate-x-full');
      document.getElementById('mobileDrawerBackdrop').classList.add('hidden');
    }

    function applyDesktopSidebarState() {
      const sb = document.getElementById('sidebar');
      const shell = document.getElementById('appShell');
      const brand = document.getElementById('headerCompactBrand');
      const lbl = document.getElementById('desktopSidebarToggleLabel');
      if (sb) { sb.classList.toggle('lg:translate-x-0', !desktopSidebarHidden); sb.classList.toggle('lg:-translate-x-full', desktopSidebarHidden); }
      if (shell) { shell.classList.toggle('lg:pl-64', !desktopSidebarHidden); shell.classList.toggle('lg:pl-0', desktopSidebarHidden); }
      if (brand) { brand.classList.toggle('lg:hidden', !desktopSidebarHidden); brand.classList.toggle('lg:flex', desktopSidebarHidden); }
      if (lbl) lbl.classList.toggle('hidden', !desktopSidebarHidden);
    }

    function toggleDesktopSidebar() {
      desktopSidebarHidden = !desktopSidebarHidden;
      try { localStorage.setItem(SIDEBAR_PREF_KEY, desktopSidebarHidden ? '1' : '0'); } catch (e) {}
      applyDesktopSidebarState();
      refreshIcons();
    }

    function applyTheme() {
      const isDark = currentTheme === 'dark';
      document.documentElement.classList.toggle('dark', isDark);
      const btn = document.getElementById('themeToggleBtn');
      if (btn) {
        btn.innerHTML = `<i data-lucide="${isDark ? 'sun' : 'moon'}" class="h-4 w-4"></i>`;
        btn.title = isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối (dễ nhìn khi trực đêm)';
      }
      refreshIcons();
    }

    function toggleTheme() {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(THEME_PREF_KEY, currentTheme); } catch (e) {}
      applyTheme();
      showToast(currentTheme === 'dark' ? 'Đã bật giao diện Tối' : 'Đã bật giao diện Sáng');
    }

    function renderApp() {
      updateShellMeta();
      updateAutocompleteDatalists();
      const main = document.getElementById('mainContent');
      if (!main) return;
      if (currentView === 'dashboard') main.innerHTML = renderDashboard();
      else if (currentView === 'cases') main.innerHTML = renderCasesView();
      else if (currentView === 'record_detail') main.innerHTML = renderRecordDetailPage();
      else if (currentView === 'notes') main.innerHTML = renderNotesView();
      else if (currentView === 'scores') main.innerHTML = renderScoresView();
      else if (currentView === 'library') main.innerHTML = renderLibraryView();
      refreshIcons();
    }

    // ==================== DASHBOARD VIEW ====================
    function renderDashboard() {
      const activeCases = getActiveCases();
      const pinnedCases = activeCases.filter(c => c.pinned);
      const inProgressCount = activeCases.filter(c => c.status !== 'Đã trình').length;
      const recentNotes = state.notes.slice(0, 4);

      return `
        <div class="space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h1 class="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Đợt thực tập: <span class="text-sky-700">${escapeHtml(state.rotation.name)}</span>
              <span class="ml-1 inline-block rounded-lg bg-slate-100 px-2 py-0.5 align-middle text-xs font-semibold text-slate-600">Tuần ${state.rotation.week}/${state.rotation.totalWeeks}</span>
            </h1>
            <button type="button" onclick="openRotationModal()" class="text-xs font-medium text-slate-500 hover:text-sky-600">Chỉnh đợt thực tập</button>
          </div>

          <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <button type="button" onclick="openNewRecordPicker()" class="group flex items-center gap-3.5 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-left transition hover:border-sky-400 hover:bg-sky-50 hover:shadow-sm">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm transition group-hover:scale-105"><i data-lucide="file-plus-2" class="h-5 w-5"></i></div>
              <div class="min-w-0"><div class="text-sm font-bold text-slate-900">+ Nhập bệnh án mới</div><div class="text-xs text-slate-600">6 mẫu chuyên biệt theo khoa</div></div>
            </button>
            <button type="button" onclick="navigate('cases')" class="group flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-sky-300 hover:shadow-sm">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-100"><i data-lucide="folder-heart" class="h-5 w-5"></i></div>
              <div class="min-w-0"><div class="text-sm font-bold text-slate-900">Kho Bệnh án (${activeCases.length})</div><div class="text-xs text-slate-500">${inProgressCount} đang theo dõi</div></div>
            </button>
            <button type="button" onclick="openNoteModal(null)" class="group flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-sky-300 hover:shadow-sm">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-100"><i data-lucide="pen-line" class="h-5 w-5"></i></div>
              <div class="min-w-0"><div class="text-sm font-bold text-slate-900">+ Ghi chú nhanh</div><div class="text-xs text-slate-500">Lưu kiến thức trực &amp; đi buồng</div></div>
            </button>
          </div>

          <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div class="space-y-6 lg:col-span-8">
              <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div class="mb-4 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2"><i data-lucide="pin" class="h-4 w-4 text-sky-600"></i><h2 class="text-xs font-bold uppercase tracking-wider text-slate-700">1. Bệnh án đang theo dõi (Ghim)</h2></div>
                  <button type="button" onclick="navigate('cases')" class="text-xs font-semibold text-sky-600 hover:text-sky-700">Xem tất cả →</button>
                </div>
                ${pinnedCases.length === 0 ? `<div class="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">Chưa có bệnh án nào được ghim.</div>` : `
                  <div class="divide-y divide-slate-100">
                    ${pinnedCases.map(c => `
                      <div class="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                        <button type="button" onclick="openRecordPage('${c.id}', 'read')" class="group min-w-0 flex-1 text-left">
                          <div class="flex flex-wrap items-center gap-2">
                            <span class="text-sm font-semibold text-slate-900 group-hover:text-sky-700">${escapeHtml(c.patient)}</span>
                            <span class="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">${escapeHtml(SUBTYPE_META[c.templateSubtype].label)}</span>
                            <span class="rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(c.status)}">${escapeHtml(c.status)}</span>
                            ${c.hospitalName ? `<span class="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-500">🏥 ${escapeHtml(c.hospitalName)}</span>` : ''}
                          </div>
                          <p class="mt-1 truncate text-xs text-slate-500">${escapeHtml(stripHtml(c.diagnosis || c.chief))}</p>
                        </button>
                        <div class="flex shrink-0 items-center gap-1">
                          <button type="button" onclick="requestTrashCase('${c.id}')" class="rounded-lg p-1.5 text-rose-500 transition hover:bg-rose-50 hover:text-rose-700" title="Chuyển vào Thùng rác" aria-label="Xóa bệnh án"><i data-lucide="trash-2" class="h-4 w-4"></i></button>
                          <button type="button" onclick="togglePinCase('${c.id}')" class="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600" title="Bỏ ghim" aria-label="Bỏ ghim"><i data-lucide="pin-off" class="h-4 w-4"></i></button>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                `}
                <div class="mt-4 border-t border-slate-100 pt-3">
                  <button type="button" onclick="navigate('cases')" class="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-700"><span>Xem tất cả trong Kho Bệnh án</span><i data-lucide="arrow-right" class="h-3.5 w-3.5"></i></button>
                </div>
              </section>

              <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div class="mb-4 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2"><i data-lucide="notebook-text" class="h-4 w-4 text-amber-600"></i><h2 class="text-xs font-bold uppercase tracking-wider text-slate-700">2. Ghi chú lâm sàng gần đây</h2></div>
                  <button type="button" onclick="navigate('notes')" class="text-xs font-semibold text-sky-600 hover:text-sky-700">Quản lý ghi chú →</button>
                </div>
                <div class="space-y-2.5">
                  ${recentNotes.map(n => `
                    <button type="button" onclick="openNoteModal('${n.id}')" class="flex w-full items-start justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-left transition hover:border-sky-200 hover:bg-sky-50/40">
                      <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center gap-2"><span class="text-sm font-semibold text-slate-900">${escapeHtml(n.title)}</span>${n.tag ? `<span class="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">${escapeHtml(n.tag)}</span>` : ''}</div>
                        <p class="mt-1 line-clamp-1 text-xs text-slate-500">${escapeHtml(n.content)}</p>
                      </div>
                      <span class="shrink-0 text-[11px] text-slate-400">${escapeHtml(n.updatedAt)}</span>
                    </button>
                  `).join('')}
                </div>
              </section>
            </div>

            <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:self-start">
              <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div class="mb-3 flex items-center gap-2"><i data-lucide="calendar-clock" class="h-4 w-4 text-sky-600"></i><h2 class="text-xs font-bold uppercase tracking-wider text-slate-700">1. Lịch giao ban &amp; Trực</h2></div>
                <div class="space-y-2">
                  ${state.schedule.map(item => `
                    <div class="flex items-start justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2">
                      <label class="flex flex-1 cursor-pointer items-start gap-2.5 text-sm">
                        <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleSchedule('${item.id}')" class="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-600" />
                        <span class="${item.done ? 'line-through text-slate-400' : 'font-medium text-slate-700'} text-xs leading-snug">${escapeHtml(item.text)}</span>
                      </label>
                      <button type="button" onclick="deleteSchedule('${item.id}')" class="text-slate-400 hover:text-rose-500" aria-label="Xóa lịch"><i data-lucide="x" class="h-3.5 w-3.5"></i></button>
                    </div>
                  `).join('')}
                </div>
                <form onsubmit="addScheduleItem(event)" class="mt-3 flex gap-2">
                  <input id="newScheduleInput" type="text" placeholder="VD: T5: Trực cấp cứu..." class="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs focus:border-sky-400 focus:outline-none" />
                  <button type="submit" class="shrink-0 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800">Thêm</button>
                </form>
              </section>

              <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div class="mb-3 flex items-center gap-2"><i data-lucide="zap" class="h-4 w-4 text-amber-500"></i><h2 class="text-xs font-bold uppercase tracking-wider text-slate-700">2. Tra cứu nhanh</h2></div>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" onclick="navigate('scores', 'egfr')" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700">eGFR</button>
                  <button type="button" onclick="navigate('scores', 'gcs')" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700">Glasgow</button>
                  <button type="button" onclick="navigate('scores', 'bmi')" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700">BMI</button>
                  <button type="button" onclick="navigate('scores', 'apgar')" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700">Apgar</button>
                  <button type="button" onclick="navigate('library', 'labs')" class="rounded-xl border border-sky-200 bg-sky-50/70 px-3 py-2.5 text-xs font-semibold text-sky-700 hover:bg-sky-100">CLS chuẩn</button>
                  <button type="button" onclick="navigate('library', 'icd10')" class="rounded-xl border border-sky-200 bg-sky-50/70 px-3 py-2.5 text-xs font-semibold text-sky-700 hover:bg-sky-100">ICD-10</button>
                </div>
              </section>


            </div>
          </div>
        </div>
      `;
    }

    // ==================== FULL-SCREEN RECORD PAGE (/records/[id]) ====================
    function setRecordSubView(subView) {
      recordSubView = subView || 'main';
      if (recordSubView !== 'cls') highlightedClsId = null;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openClsResultInPanel(clsId) {
      recordSubView = 'cls';
      highlightedClsId = clsId;
      renderApp();
      setTimeout(() => {
        const el = document.getElementById('cls_card_' + clsId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }

    function openRecordNotesDrawer() {
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      recordNotesDrawerOpen = true;
      const drawer = document.getElementById('recordNotesDrawer');
      const bd = document.getElementById('recordNotesBackdrop');
      const ta = document.getElementById('recordNotesDrawerTextarea');
      const sub = document.getElementById('recordNotesDrawerSub');
      if (ta) ta.value = rec.recordNotes || '';
      if (sub) sub.textContent = maskName(rec.patient) + ' • Tự động loại bỏ khi xuất bản in A4';
      if (bd) {
        bd.classList.remove('hidden');
        requestAnimationFrame(() => bd.classList.remove('opacity-0'));
      }
      if (drawer) {
        requestAnimationFrame(() => drawer.classList.remove('translate-x-full'));
      }
      updateShellMeta();
      setTimeout(() => { if (ta) ta.focus(); }, 220);
      refreshIcons();
    }

    function closeRecordNotesDrawer() {
      if (!recordNotesDrawerOpen) return;
      recordNotesDrawerOpen = false;
      const drawer = document.getElementById('recordNotesDrawer');
      const bd = document.getElementById('recordNotesBackdrop');
      if (drawer) drawer.classList.add('translate-x-full');
      updateShellMeta();
      if (bd) {
        bd.classList.add('opacity-0');
        setTimeout(() => { if (!recordNotesDrawerOpen) bd.classList.add('hidden'); }, 300);
      }
    }

    function toggleRecordNotesDrawer() {
      if (recordNotesDrawerOpen) closeRecordNotesDrawer();
      else openRecordNotesDrawer();
    }

    function updateActiveRecordNotesFromDrawer(val) {
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      rec.recordNotes = val;
      rec.updatedAt = 'Vừa xong';
      saveState();
    }

    function scrollToRecordSection(secId) {
      const el = document.getElementById(secId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function updateRecField(path, value) {
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      const parts = path.split('.');
      let obj = rec;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!obj[parts[i]] || typeof obj[parts[i]] !== 'object') obj[parts[i]] = {};
        obj = obj[parts[i]];
      }
      obj[parts[parts.length - 1]] = value;
      if (path === 'admin.dob' && rec.templateSubtype === 'NHI') {
        const computed = formatPediatricAge(value);
        if (computed) rec.admin.age = computed;
      }
      rec.updatedAt = 'Vừa xong';
      saveState();
      if (path === 'admin.dob' || path === 'status' || path === 'hospitalName' || path === 'folderId') renderApp();
    }

    function changeRecordSubtype(newSubtype) {
      const rec = getRecordById(activeRecordId);
      if (!rec || rec.templateSubtype === newSubtype) return;
      const newMeta = SUBTYPE_META[newSubtype];
      if (!newMeta) return;
      if (rec.specialty !== newMeta.specialty && rec.specialtyExtra && rec.specialtyExtra.trim()) {
        if (!Array.isArray(rec.legacySpecialtyData)) rec.legacySpecialtyData = [];
        rec.legacySpecialtyData.push({ fromSpecialty: rec.specialty, label: getSpecialtyMeta(rec.specialty).extraLabel, value: rec.specialtyExtra.trim() });
        rec.specialtyExtra = '';
      }
      rec.templateSubtype = newSubtype;
      rec.specialty = newMeta.specialty;
      rec.organs = buildDefaultOrgans(newSubtype);
      rec.updatedAt = 'Vừa xong';
      saveState();
      renderApp();
      showToast('Đã chuyển sang mẫu ' + newMeta.label);
    }

    function addRecordSubTag() {
      const rec = getRecordById(activeRecordId);
      const inp = document.getElementById('recSubTagInput');
      if (!rec || !inp) return;
      const parts = inp.value.split(',').map(s => s.trim()).filter(Boolean);
      parts.forEach(p => {
        if (!rec.subSpecialtyTags.some(x => x.toLowerCase() === p.toLowerCase())) rec.subSpecialtyTags.push(p);
      });
      inp.value = '';
      saveState();
      renderApp();
    }

    function removeRecordSubTag(idx) {
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      rec.subSpecialtyTags.splice(idx, 1);
      saveState();
      renderApp();
    }

    function fillOrganNormal(idx) {
      const rec = getRecordById(activeRecordId);
      if (!rec || !rec.organs[idx]) return;
      const org = rec.organs[idx];
      if (org.mode === 'quad') {
        const macro = NORMAL_MACROS['quad_' + org.key] || NORMAL_MACROS.quad_other;
        org.quad = { ...macro };
      } else if (org.mode === 'ob_prenatal') {
        org.sub = {
          breast: '2 vú cân đối, núm vú không tụt, không khối bất thường.',
          abdomen: 'TC hình trứng trục dọc, BCTC ... cm, VB ... cm, Leopold ngôi đầu lưng trái, cơn co TC (-), tim thai 140 l/p đều rõ.',
          vaginal: 'CTC đóng, mật độ chắc, đầu ối còn, khung chậu bình thường trên lâm sàng.'
        };
      } else if (org.mode === 'ob_postpartum') {
        org.sub = {
          breast: '2 vú mềm, căng sữa đều, đầu vú không nứt, không viêm.',
          abdomen: 'TC co hồi chắc dưới rốn ... cm, ấn không đau, vết mổ khô sạch.',
          perineum: 'Vết may TSM khô, không sưng tụ máu; sản dịch đỏ sẫm lượng vừa, không hôi.',
          newborn: 'Bé hồng hào, khóc to, thở đều, bú tốt, rốn khô, tiêu tiểu bình thường.'
        };
      } else if (org.mode === 'msk_surgical') {
        org.sub = { ...NORMAL_MACROS.msk_surgical };
      } else {
        org.value = NORMAL_MACROS[org.key] || NORMAL_MACROS.other;
      }
      saveState();
      renderApp();
      showToast('Đã điền nhanh bình thường cho ' + org.title);
    }

    function moveOrganPriorityUp(idx) {
      const rec = getRecordById(activeRecordId);
      if (!rec || idx <= 1) return; // Keep index 0 (Toàn thân/Toàn trạng) at top
      const item = rec.organs.splice(idx, 1)[0];
      rec.organs.splice(1, 0, item);
      saveState();
      renderApp();
      showToast('Đã đưa ' + item.title + ' lên ngay sau Toàn thân');
    }

    function updateOrganText(idx, val) {
      const rec = getRecordById(activeRecordId);
      if (!rec || !rec.organs[idx]) return;
      rec.organs[idx].value = val;
      saveState();
    }

    function updateOrganSub(idx, subKey, val) {
      const rec = getRecordById(activeRecordId);
      if (!rec || !rec.organs[idx]) return;
      if (rec.organs[idx].mode === 'quad') {
        if (!rec.organs[idx].quad) rec.organs[idx].quad = {};
        rec.organs[idx].quad[subKey] = val;
      } else {
        if (!rec.organs[idx].sub) rec.organs[idx].sub = {};
        rec.organs[idx].sub[subKey] = val;
      }
      saveState();
    }

    function renderRecordDetailPage() {
      const rec = getRecordById(activeRecordId);
      if (!rec) {
        return `<div class="rounded-2xl border border-slate-200 bg-white p-10 text-center"><p class="text-sm text-slate-500">Không tìm thấy bệnh án.</p><button type="button" onclick="navigate('cases')" class="mt-3 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white">Quay lại Kho Bệnh án</button></div>`;
      }
      const meta = SUBTYPE_META[rec.templateSubtype] || SUBTYPE_META.NOI;
      const isEdit = recordMode === 'edit';
      const clsCount = (rec.paraclinicalItems || []).length;
      const displayPatient = maskName(rec.patient);

      // Build TOC dynamically based on subtype
      const isOb = rec.templateSubtype === 'SAN_TIEN_SAN' || rec.templateSubtype === 'SAN_HAU_SAN';
      const tocItems = [
        { id: 'sec_admin', label: 'Hành chính' },
        { id: 'sec_chief', label: 'Lý do vào viện' },
        ...(isOb
          ? [{ id: 'sec_past', label: 'Tiền sử (PARA)' }, { id: 'sec_history', label: 'Bệnh sử Sản' }]
          : [{ id: 'sec_history', label: 'Bệnh sử' }, ...(rec.templateSubtype !== 'NGOAI_HAU_PHAU' ? [{ id: 'sec_past', label: 'Tiền sử' }] : [])]
        ),
        { id: 'sec_exam', label: 'Khám lâm sàng', children: rec.organs.map((o, i) => ({ id: 'sec_org_' + i, label: o.title.replace(/^\d+(\.\d+)?\s*/, '') })) },
        { id: 'sec_summary', label: 'Tóm tắt bệnh án' },
        { id: 'sec_dx', label: 'Chẩn đoán' },
        ...(rec.templateSubtype !== 'NGOAI_HAU_PHAU' ? [{ id: 'sec_cls', label: `Cận lâm sàng (${clsCount})` }] : []),
        { id: 'sec_tx', label: 'Điều trị & Tiên lượng' }
      ];

      return `
        <div class="space-y-4">
          <!-- Top Sticky Record Toolbar -->
          <div id="recordTopToolbar" class="no-print rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
            <!-- Row 1: Breadcrumb + Patient + Badges -->
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" onclick="navigate('cases')" class="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200">
                  ← Kho Bệnh án / ${escapeHtml(rec.specialty)}
                </button>
                <span class="text-slate-300">|</span>
                <h1 class="text-sm font-extrabold text-slate-900 sm:text-base">${escapeHtml(displayPatient)}</h1>
                <span class="rounded-md bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-800">${escapeHtml(meta.label)}</span>
                <span class="rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(rec.status)}">${escapeHtml(rec.status)}</span>
                ${rec.hospitalName ? `<span class="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">🏥 ${escapeHtml(rec.hospitalName)}</span>` : ''}
                ${(rec.subSpecialtyTags || []).map(t => `<span class="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700">${escapeHtml(t)}</span>`).join('')}
              </div>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="copyCaseById('${rec.id}')" class="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50">Copy</button>
                <button type="button" onclick="openMoveModal(['${rec.id}'], 'folder')" class="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50">Di chuyển</button>
              </div>
            </div>

            <!-- Row 2: Read/Edit + Anonymize + Print A4 || 3 Split-Panel Toggles -->
            <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2.5">
              <div class="flex flex-wrap items-center gap-2">
                <div class="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
                  <button type="button" onclick="recordMode='read'; renderApp();" class="rounded-lg px-3 py-1 transition ${!isEdit?'bg-sky-600 text-white shadow-xs':'text-slate-600 hover:text-slate-900'}">Đọc</button>
                  <button type="button" onclick="recordMode='edit'; renderApp();" class="rounded-lg px-3 py-1 transition ${isEdit?'bg-sky-600 text-white shadow-xs':'text-slate-600 hover:text-slate-900'}">Sửa</button>
                </div>
                <button type="button" onclick="recordAnonymized=!recordAnonymized; renderApp();" class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${recordAnonymized?'border-emerald-300 bg-emerald-50 text-emerald-800':'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}">
                  <i data-lucide="shield" class="h-3.5 w-3.5"></i>Ẩn danh: ${recordAnonymized ? 'Bật' : 'Tắt'}
                </button>
                <button type="button" onclick="window.print()" class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                  <i data-lucide="printer" class="h-3.5 w-3.5"></i>Xuất A4
                </button>
                <button type="button" onclick="requestDeleteActiveRecord()" class="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100" title="Chuyển bệnh án vào Thùng rác">
                  <i data-lucide="trash-2" class="h-3.5 w-3.5"></i>Xóa
                </button>
                <button type="button" onclick="recordTocCollapsed=!recordTocCollapsed; renderApp();" class="hidden items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 xl:inline-flex" title="Thu gọn Mục lục">
                  <i data-lucide="list-tree" class="h-3.5 w-3.5"></i>Mục lục
                </button>
              </div>

              <!-- Sub-page Navigation (Bệnh án chính | Biện luận | CLS) + Slide-over Ghi chú -->
              <div class="flex flex-wrap items-center gap-1.5">
                <button type="button" onclick="setRecordSubView('main')" class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${recordSubView==='main'?'border-slate-800 bg-slate-900 text-white shadow-xs':'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}">
                  📄 Bệnh án
                </button>
                <button type="button" onclick="setRecordSubView('reasoning')" class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${recordSubView==='reasoning'?'border-violet-500 bg-violet-600 text-white shadow-xs':'border-violet-200 bg-violet-50 text-violet-800 hover:bg-violet-100'}">
                  🧠 Biện luận
                </button>
                <button type="button" onclick="setRecordSubView('cls')" class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${recordSubView==='cls'?'border-sky-500 bg-sky-600 text-white shadow-xs':'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100'}">
                  🔬 CLS (${clsCount})
                </button>
                <button type="button" onclick="toggleRecordNotesDrawer()" class="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-100">
                  📝 Ghi chú
                </button>
              </div>
            </div>
          </div>

          <!-- Dedicated Full-Page Body (Main Record | Biện luận Page | CLS Page) -->
          ${recordSubView === 'main' ? `
            <div class="flex flex-col gap-5 xl:flex-row xl:items-start">
              <!-- Compact Horizontal Quick TOC Strip for Phone & iPad (< xl) -->
              <div class="no-print flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-xs xl:hidden">
                <span class="shrink-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">Mục lục:</span>
                ${tocItems.map(t => `<button type="button" onclick="scrollToRecordSection('${t.id}')" class="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700">${escapeHtml(t.label)}</button>`).join('')}
              </div>
              ${!recordTocCollapsed ? `
                <aside class="no-print hidden w-[200px] shrink-0 sticky top-20 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs xl:block">
                  <div class="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Mục lục bệnh án</div>
                  <nav class="space-y-1 text-xs">
                    ${tocItems.map(t => `
                      <div>
                        <button type="button" onclick="scrollToRecordSection('${t.id}')" class="block w-full truncate rounded-lg px-2 py-1 text-left font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700">${escapeHtml(t.label)}</button>
                        ${t.children ? `<div class="ml-2.5 mt-0.5 space-y-0.5 border-l border-slate-200 pl-2">${t.children.map(ch => `<button type="button" onclick="scrollToRecordSection('${ch.id}')" class="block w-full truncate py-0.5 text-left text-[11px] text-slate-500 hover:text-sky-700">${escapeHtml(ch.label)}</button>`).join('')}</div>` : ''}
                      </div>
                    `).join('')}
                  </nav>
                </aside>
              ` : ''}
              <article class="print-full mx-auto w-full max-w-4xl min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
                ${isEdit ? renderRecordEditMetaStrip(rec) : ''}
                ${renderRecordMainBody(rec, isEdit)}
              </article>
            </div>
          ` : (recordSubView === 'reasoning' ? renderReasoningFullPage(rec) : renderClsFullPage(rec))}
        </div>
      `;
    }

    function renderRecordEditMetaStrip(rec) {
      return `
        <div class="no-print mb-6 space-y-3 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label class="mb-1 block text-[11px] font-bold text-slate-700">Mẫu bệnh án (6 mẫu độc lập)</label>
              <select onchange="changeRecordSubtype(this.value)" class="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold">
                ${Object.entries(SUBTYPE_META).map(([k, v]) => `<option value="${k}" ${rec.templateSubtype===k?'selected':''}>${v.label}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="mb-1 block text-[11px] font-bold text-slate-700">Trạng thái đi buồng</label>
              <select onchange="updateRecField('status', this.value)" class="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold">
                ${['Đang hỏi bệnh', 'Đang biện luận', 'Chờ giao ban', 'Đang theo dõi', 'Đã trình'].map(s => `<option value="${s}" ${rec.status===s?'selected':''}>${s}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="mb-1 block text-[11px] font-bold text-slate-700">Tệp lưu trữ riêng</label>
              <select onchange="updateRecField('folderId', this.value || null)" class="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold">
                <option value="">— Không gắn tệp —</option>
                ${state.folders.map(f => `<option value="${f.id}" ${rec.folderId===f.id?'selected':''}>${escapeHtml(f.name)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label class="mb-1 block text-[11px] font-bold text-slate-700">Thẻ Chuyên khoa lẻ (tự gõ, nhiều thẻ)</label>
              <div class="mb-1.5 flex flex-wrap gap-1">
                ${(rec.subSpecialtyTags || []).map((t, idx) => `<span class="inline-flex items-center gap-1 rounded-md bg-sky-100 px-2 py-0.5 text-[11px] font-semibold text-sky-800">${escapeHtml(t)} <button type="button" onclick="removeRecordSubTag(${idx})" class="hover:text-rose-600">&times;</button></span>`).join('')}
              </div>
              <div class="flex gap-1.5">
                <input id="recSubTagInput" type="text" list="globalSubTagsList" placeholder="VD: Da liễu, Nội Thần kinh..." onkeydown="if(event.key==='Enter'){event.preventDefault();addRecordSubTag();}" class="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs" />
                <button type="button" onclick="addRecordSubTag()" class="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-semibold text-white">+ Thẻ</button>
              </div>
            </div>
            <div>
              <label class="mb-1 block text-[11px] font-bold text-slate-700">Tên bệnh viện (1 thẻ)</label>
              <input type="text" list="globalHospitalsList" value="${escapeHtml(rec.hospitalName || '')}" onchange="updateRecField('hospitalName', this.value.trim())" placeholder="VD: BV ĐK TP, BV Trường..." class="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs" />
            </div>
          </div>
        </div>
      `;
    }

    function fieldBlock(label, value, path, isEdit, rows, placeholder, isSensitive) {
      const displayVal = isSensitive ? maskSensitive(value) : (value || '');
      if (!isEdit) {
        if (!value) return '';
        return `
          <div class="text-sm leading-relaxed text-slate-700">
            <span class="font-bold text-slate-900">${label}:</span>
            <div class="rich-content mt-0.5 leading-relaxed">${isSensitive ? escapeHtml(displayVal) : sanitizeRichHtml(displayVal)}</div>
          </div>
        `;
      }
      if (rows && rows > 1) {
        return `
          <div>
            <label class="mb-1 block text-xs font-bold text-slate-700">${label}</label>
            <div contenteditable="true" data-ctx="${path==='summary'?'summary':(path==='treatment'?'treatment':(path==='reasoning'?'reasoning':'general'))}" onfocus="setActiveEditorContext(this)" data-placeholder="${escapeHtml(placeholder || 'Nhập nội dung... (gõ / để mở lệnh nhanh)')}" oninput="updateRecField('${path}', this.innerHTML)" class="rich-editor w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 focus:border-sky-400 focus:outline-none">${sanitizeRichHtml(value || '')}</div>
          </div>
        `;
      }
      return `
        <div>
          <label class="mb-1 block text-xs font-bold text-slate-700">${label}</label>
          <input type="text" value="${escapeHtml(value || '')}" placeholder="${escapeHtml(placeholder || '')}" oninput="updateRecField('${path}', this.value)" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm focus:border-sky-400 focus:outline-none" />
        </div>
      `;
    }

    function renderClsSummaryList(rec, filterGroups) {
      const all = rec.paraclinicalItems || [];
      const items = filterGroups ? all.filter(i => filterGroups.includes(i.clinicalGroup)) : all;
      const meta = SUBTYPE_META[rec.templateSubtype] || SUBTYPE_META.NOI;

      if (items.length === 0) {
        return `<div class="rounded-xl border border-dashed border-slate-200 p-3 text-xs text-slate-400">Chưa có kết quả cận lâm sàng. Bấm "+ Thêm CLS" để nhập 1 lần và tự đồng bộ sang ngăn 🔬 CLS.</div>`;
      }
      return `
        <div class="space-y-2">
          ${items.map(it => {
            const grpLabel = (meta.clsGroups.find(g => g[0] === it.clinicalGroup) || ['', 'CLS'])[1];
            const imgCount = (it.images || []).length;
            return `
              <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="text-xs font-bold text-slate-900">${escapeHtml(it.title)}</span>
                    ${it.performedAt ? `<span class="text-[11px] text-slate-400">(${escapeHtml(it.performedAt)})</span>` : ''}
                    <span class="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 border border-slate-200">${escapeHtml(grpLabel)}</span>
                  </div>
                  <p class="mt-0.5 text-xs text-slate-700">${escapeHtml(it.conclusion)}</p>
                </div>
                <button type="button" onclick="openClsResultInPanel('${it.id}')" class="no-print shrink-0 inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-semibold text-sky-700 hover:bg-sky-50">
                  👁 Xem kết quả${imgCount > 0 ? ` (${imgCount} ảnh)` : ''}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function renderRecordMainBody(rec, isEdit) {
      const st = rec.templateSubtype;
      const meta = SUBTYPE_META[st] || SUBTYPE_META.NOI;
      const isOb = st === 'SAN_TIEN_SAN' || st === 'SAN_HAU_SAN';
      const isNhi = st === 'NHI';
      const isNgoaiHP = st === 'NGOAI_HAU_PHAU';

      // I. Hành chính
      const adminHtml = `
        <section id="sec_admin" class="space-y-3 border-b border-slate-100 pb-5">
          <div class="text-center pb-2">
            <div class="text-xs font-bold uppercase tracking-widest text-sky-700">BỆNH ÁN ${escapeHtml(meta.label.toUpperCase())}</div>
            <h2 class="mt-0.5 text-lg font-extrabold text-slate-900">${escapeHtml(maskName(rec.patient))}</h2>
          </div>
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">HÀNH CHÍNH</h3>
          <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            ${fieldBlock('Họ và tên (IN HOA)', rec.patient, 'patient', isEdit, 1, 'NGUYỄN VĂN A.', false)}
            ${isNhi && isEdit ? `
              <div>
                <label class="mb-1 block text-xs font-bold text-slate-700">Ngày sinh (tự tính ngày/tháng tuổi)</label>
                <div class="flex gap-2">
                  <input type="date" value="${escapeHtml(rec.admin.dob || '')}" onchange="updateRecField('admin.dob', this.value)" class="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs" />
                  <input type="text" value="${escapeHtml(rec.admin.age || '')}" oninput="updateRecField('admin.age', this.value)" placeholder="VD: 18 tháng tuổi" class="min-w-0 flex-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-sm" />
                </div>
              </div>
            ` : fieldBlock('Tuổi (Năm sinh)', rec.admin.age, 'admin.age', isEdit, 1, 'VD: 64 tuổi (1962)')}
            ${fieldBlock('Giới tính', rec.admin.sex, 'admin.sex', isEdit, 1, 'Nam / Nữ')}
            ${fieldBlock('Dân tộc', rec.admin.ethnicity, 'admin.ethnicity', isEdit, 1, 'Kinh')}
            ${!isNhi ? fieldBlock('Nghề nghiệp', rec.admin.job, 'admin.job', isEdit, 1, 'Ghi kèm nghề cũ nếu nghỉ hưu') : fieldBlock('Thông tin Cha & Mẹ', rec.admin.parents, 'admin.parents', isEdit, 1, 'Họ tên, tuổi, văn hóa, nghề nghiệp')}
            ${fieldBlock('Địa chỉ & SĐT người thân', rec.admin.address, 'admin.address', isEdit, 1, 'Quận/Huyện, Tỉnh + SĐT', true)}
            ${fieldBlock('Ngày giờ vào viện', rec.admin.admitTime, 'admin.admitTime', isEdit, 1, 'HH:mm dd/mm/yyyy')}
            ${fieldBlock('Ngày giờ làm bệnh án', rec.admin.examTime, 'admin.examTime', isEdit, 1, 'HH:mm dd/mm/yyyy')}
          </div>
        </section>
      `;

      // Lý do vào viện
      const chiefHtml = `
        <section id="sec_chief" class="space-y-2 border-b border-slate-100 py-5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">LÝ DO VÀO VIỆN</h3>
          ${fieldBlock('Lý do vào viện', rec.chief, 'chief', isEdit, 2, '1–2 triệu chứng cơ năng chính')}
        </section>
      `;

      // Tiền sử (Position 2 for Sản khoa, Position 3 for others, folded into Bệnh sử for Ngoại Hậu phẫu)
      let pastHtml = '';
      if (!isNgoaiHP) {
        if (isOb) {
          pastHtml = `
            <section id="sec_past" class="space-y-2.5 border-b border-slate-100 py-5">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">TIỀN SỬ</h3>
              ${fieldBlock('Gia đình', rec.pastHistory.family, 'pastHistory.family', isEdit, 2)}
              ${fieldBlock('Bản thân — Nội & Ngoại khoa (nhấn mạnh sẹo mổ cũ TC)', rec.pastHistory.internal, 'pastHistory.internal', isEdit, 2)}
              ${fieldBlock('Bản thân — Phụ khoa (tuổi có kinh, chu kỳ, KCC, BPTT)', rec.pastHistory.gyn, 'pastHistory.gyn', isEdit, 2)}
              ${fieldBlock('Bản thân — Sản khoa (PARA & các lần mang thai trước)', rec.pastHistory.obPara, 'pastHistory.obPara', isEdit, 2, 'PARA xxxx...')}
            </section>
          `;
        } else if (isNhi) {
          pastHtml = `
            <section id="sec_past" class="space-y-2.5 border-b border-slate-100 py-5">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">TIỀN SỬ (NHI KHOA)</h3>
              <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                ${fieldBlock('Sản khoa (PARA mẹ, tuổi thai, cách sinh, CNLS)', rec.pastHistory.ob, 'pastHistory.ob', isEdit, 2)}
                ${fieldBlock('Dinh dưỡng', rec.pastHistory.nutrition, 'pastHistory.nutrition', isEdit, 2)}
                ${fieldBlock('Phát triển thể chất & tâm thần–vận động', rec.pastHistory.dev, 'pastHistory.dev', isEdit, 2)}
                ${fieldBlock('Tiêm chủng (TCMR + dịch vụ)', rec.pastHistory.vaccine, 'pastHistory.vaccine', isEdit, 2)}
                ${fieldBlock('Bệnh tật & Dị ứng', rec.pastHistory.disease, 'pastHistory.disease', isEdit, 2)}
                ${fieldBlock('Gia đình & Dịch tễ', rec.pastHistory.family, 'pastHistory.family', isEdit, 2)}
              </div>
            </section>
          `;
        } else {
          pastHtml = `
            <section id="sec_past" class="space-y-2.5 border-b border-slate-100 py-5">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">TIỀN SỬ</h3>
              <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                ${fieldBlock('Bản thân — Nội khoa', rec.pastHistory.internal, 'pastHistory.internal', isEdit, 2)}
                ${fieldBlock('Bản thân — Ngoại & Sản phụ khoa', rec.pastHistory.surgicalOb, 'pastHistory.surgicalOb', isEdit, 2)}
                ${fieldBlock('Dị ứng', rec.pastHistory.allergy, 'pastHistory.allergy', isEdit, 1)}
                ${fieldBlock('Thói quen sinh hoạt (kèm gói-năm)', rec.pastHistory.habits, 'pastHistory.habits', isEdit, 1, 'VD: 15 gói-năm')}
                ${fieldBlock('Gia đình', rec.pastHistory.family, 'pastHistory.family', isEdit, 1)}
                ${fieldBlock('Dịch tễ', rec.pastHistory.epidemiology, 'pastHistory.epidemiology', isEdit, 1)}
              </div>
            </section>
          `;
        }
      }

      // Bệnh sử
      let historyHtml = '';
      if (isNgoaiHP) {
        const sh = rec.surgicalHistory || {};
        historyHtml = `
          <section id="sec_history" class="space-y-3 border-b border-slate-100 py-5">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">BỆNH SỬ (NGOẠI HẬU PHẪU)</h3>
            ${fieldBlock('Khởi phát', sh.onset, 'surgicalHistory.onset', isEdit, 2)}
            ${fieldBlock('Tiền sử', sh.past, 'surgicalHistory.past', isEdit, 2)}
            ${fieldBlock('Tình trạng lúc nhập viện', sh.atAdmission, 'surgicalHistory.atAdmission', isEdit, 2)}
            ${fieldBlock('Chẩn đoán lâm sàng & Xử trí tại cấp cứu', sh.erPlan, 'surgicalHistory.erPlan', isEdit, 2)}
            <div class="space-y-2 rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-800">Cận lâm sàng đã có (Quyết định CĐ / Bất thường khác / Bình thường)</span>
                <button type="button" onclick="openClsBuilder(null)" class="no-print rounded-lg bg-sky-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-sky-700">+ Thêm CLS</button>
              </div>
              ${renderClsSummaryList(rec, null)}
            </div>
            <div class="space-y-2.5 rounded-xl border border-orange-200 bg-orange-50/40 p-3.5">
              <div class="text-xs font-bold text-orange-900">Chẩn đoán xác định &amp; Phẫu thuật</div>
              <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                ${fieldBlock('Chẩn đoán xác định sau mổ', sh.surgeryDx, 'surgicalHistory.surgeryDx', isEdit, 1)}
                ${isEdit ? `
                  <div>
                    <label class="mb-1 block text-xs font-bold text-slate-700">Loại mổ</label>
                    <div class="flex gap-2">
                      <select onchange="updateRecField('surgicalHistory.surgeryType', this.value); renderApp();" class="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold">
                        <option value="Cấp cứu" ${sh.surgeryType==='Cấp cứu'?'selected':''}>Cấp cứu</option>
                        <option value="Chương trình" ${sh.surgeryType==='Chương trình'?'selected':''}>Chương trình</option>
                      </select>
                      ${sh.surgeryType === 'Cấp cứu' ? `<input type="text" value="${escapeHtml(sh.surgeryDelayHours || '')}" oninput="updateRecField('surgicalHistory.surgeryDelayHours', this.value)" placeholder="Cách NV ... giờ" class="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs" />` : ''}
                    </div>
                  </div>
                ` : `<div class="text-sm text-slate-700"><span class="font-bold text-slate-900">Loại mổ:</span> ${escapeHtml(sh.surgeryType || '')}${sh.surgeryType==='Cấp cứu' && sh.surgeryDelayHours ? ` (cách nhập viện ${escapeHtml(sh.surgeryDelayHours)})` : ''}</div>`}
                ${fieldBlock('Thời điểm mổ', sh.surgeryTime, 'surgicalHistory.surgeryTime', isEdit, 1)}
                ${fieldBlock('Phương pháp phẫu thuật', sh.surgeryMethod, 'surgicalHistory.surgeryMethod', isEdit, 1)}
              </div>
              ${fieldBlock('Tường trình phẫu thuật', sh.surgeryReport, 'surgicalHistory.surgeryReport', isEdit, 3)}
            </div>
            ${fieldBlock('Diễn tiến hậu phẫu (từng ngày / giai đoạn)', sh.postOpCourse, 'surgicalHistory.postOpCourse', isEdit, 3)}
          </section>
        `;
      } else if (st === 'SAN_HAU_SAN') {
        historyHtml = `
          <section id="sec_history" class="space-y-2.5 border-b border-slate-100 py-5">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">BỆNH SỬ HẬU SẢN / HẬU PHẪU</h3>
            ${fieldBlock('Quá trình mang thai lần này', rec.history.pregnancy, 'history.pregnancy', isEdit, 2)}
            ${fieldBlock('Tóm tắt chuyển dạ & Sinh/Mổ (giờ sinh, bé: giới, cân nặng, Apgar 1–5p)', rec.history.delivery, 'history.delivery', isEdit, 3)}
            ${fieldBlock('Diễn tiến hậu sản / hậu phẫu (2 giờ đầu + từng ngày: sinh hiệu, TC, sản dịch, tiết sữa, bé)', rec.history.postpartum, 'history.postpartum', isEdit, 3)}
            ${fieldBlock('Tình trạng hiện tại', rec.history.current, 'history.current', isEdit, 2)}
          </section>
        `;
      } else if (st === 'SAN_TIEN_SAN') {
        historyHtml = `
          <section id="sec_history" class="space-y-2.5 border-b border-slate-100 py-5">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">BỆNH SỬ TIỀN SẢN</h3>
            ${fieldBlock('Quá trình mang thai lần này (tuổi thai, dự sinh, 3 tam cá nguyệt, VAT, tăng cân)', rec.history.pregnancy, 'history.pregnancy', isEdit, 2)}
            ${fieldBlock('Diễn tiến bệnh lý / Quá trình chuyển dạ', rec.history.labor, 'history.labor', isEdit, 3)}
            ${fieldBlock('Tình trạng hiện tại', rec.history.current, 'history.current', isEdit, 2)}
          </section>
        `;
      } else {
        historyHtml = `
          <section id="sec_history" class="space-y-2.5 border-b border-slate-100 py-5">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">BỆNH SỬ</h3>
            ${fieldBlock('Quá trình bệnh lý', rec.history.onset, 'history.onset', isEdit, 3)}
            ${fieldBlock('Xử trí tuyến trước', rec.history.preHospital, 'history.preHospital', isEdit, 2)}
            ${fieldBlock('Tình trạng lúc nhập viện', rec.history.atAdmission, 'history.atAdmission', isEdit, 2)}
            ${fieldBlock('Diễn tiến bệnh phòng (theo ngày)', rec.history.progression, 'history.progression', isEdit, 2)}
            ${fieldBlock('Tình trạng hiện tại', rec.history.current, 'history.current', isEdit, 2)}
          </section>
        `;
      }

      // Khám lâm sàng (Tách từng cơ quan + Macro + ↑ Đưa lên đầu)
      const examHtml = `
        <section id="sec_exam" class="space-y-3 border-b border-slate-100 py-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">KHÁM LÂM SÀNG</h3>
            ${isNgoaiHP ? (isEdit
              ? `<input type="text" value="${escapeHtml(rec.postOpDay || '')}" oninput="updateRecField('postOpDay', this.value)" placeholder="VD: Hậu phẫu ngày thứ 2" class="rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-800" />`
              : (rec.postOpDay ? `<span class="rounded-lg bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-800">${escapeHtml(rec.postOpDay)}</span>` : ''))
            : ''}
          </div>
          <div class="space-y-3">
            ${rec.organs.map((org, idx) => `
              <div id="sec_org_${idx}" class="rounded-xl border border-slate-200 bg-slate-50/40 p-3.5">
                <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-bold text-slate-900">${escapeHtml(org.title)}</span>
                  ${isEdit ? `
                    <div class="no-print flex items-center gap-1.5">
                      ${idx > 1 ? `<button type="button" onclick="moveOrganPriorityUp(${idx})" class="rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:border-sky-300 hover:text-sky-700" title="Đẩy cơ quan tổn thương lên ngay sau Toàn thân">↑ Đưa lên đầu</button>` : ''}
                    </div>
                  ` : ''}
                </div>
                ${renderOrganBody(org, idx, isEdit)}
              </div>
            `).join('')}
          </div>
        </section>
      `;

      // Tóm tắt + Chẩn đoán + Quick Biện luận link
      const dxHtml = `
        <section id="sec_summary" class="space-y-2.5 border-b border-slate-100 py-5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">TÓM TẮT BỆNH ÁN</h3>
          ${fieldBlock('Tóm tắt hội chứng & triệu chứng có giá trị', rec.summary, 'summary', isEdit, 3)}
        </section>
        <section id="sec_dx" class="space-y-2.5 border-b border-slate-100 py-5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">CHẨN ĐOÁN</h3>
          ${fieldBlock('Chẩn đoán sơ bộ / lâm sàng', rec.diagnosis, 'diagnosis', isEdit, 2)}
          ${!isNgoaiHP ? fieldBlock('Chẩn đoán phân biệt', rec.diffDiagnosis, 'diffDiagnosis', isEdit, 2) : ''}
          <div class="no-print pt-1">
            <button type="button" onclick="setRecordSubView('reasoning')" class="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-800 hover:bg-violet-100">
              🧠 Mở trang ${escapeHtml(meta.reasoningTitle)} →
            </button>
          </div>
        </section>
      `;

      // CLS Section (for non-Ngoại Hậu phẫu, since Ngoại Hậu phẫu puts CLS in 3.5)
      const clsSectionHtml = !isNgoaiHP ? `
        <section id="sec_cls" class="space-y-3 border-b border-slate-100 py-5">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">CẬN LÂM SÀNG ĐÃ CÓ</h3>
            <button type="button" onclick="openClsBuilder(null)" class="no-print rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-700">+ Thêm CLS</button>
          </div>
          ${renderClsSummaryList(rec, null)}
        </section>
      ` : '';

      // Pediatric mg/kg helper inside Điều trị for NHI
      const pedDoseHelper = isNhi && isEdit ? `
        <div class="no-print rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs">
          <div class="font-bold text-emerald-900">Tính nhanh liều thuốc Nhi (mg/kg)</div>
          <div class="mt-2 flex flex-wrap items-center gap-2">
            <label class="flex items-center gap-1">CN (kg): <input type="number" step="0.1" value="${escapeHtml(pedDoseCalc.weight)}" oninput="pedDoseCalc.weight=this.value; renderApp();" class="w-16 rounded-lg border border-emerald-200 bg-white px-2 py-1 text-xs" /></label>
            <label class="flex items-center gap-1">Liều (mg/kg): <input type="number" step="0.5" value="${escapeHtml(pedDoseCalc.mgPerKg)}" oninput="pedDoseCalc.mgPerKg=this.value; renderApp();" class="w-16 rounded-lg border border-emerald-200 bg-white px-2 py-1 text-xs" /></label>
            <span class="rounded-lg bg-emerald-600 px-2.5 py-1 font-bold text-white">Kết quả: ${(Math.max(0, (parseFloat(pedDoseCalc.weight)||0) * (parseFloat(pedDoseCalc.mgPerKg)||0))).toFixed(1)} mg</span>
          </div>
        </div>
      ` : '';

      // Chẩn đoán xác định + Điều trị + Tiên lượng
      const txHtml = `
        <section id="sec_tx" class="space-y-3 pt-5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-sky-800">CHẨN ĐOÁN XÁC ĐỊNH • ĐIỀU TRỊ • TIÊN LƯỢNG</h3>
          ${fieldBlock('Chẩn đoán xác định', rec.finalDiagnosis, 'finalDiagnosis', isEdit, 2)}
          ${pedDoseHelper}
          ${fieldBlock('Hướng điều trị & Điều trị cụ thể', rec.treatment, 'treatment', isEdit, 3)}
          ${fieldBlock('Tiên lượng & Dự phòng', rec.prognosis, 'prognosis', isEdit, 2)}
          ${(rec.legacySpecialtyData && rec.legacySpecialtyData.length > 0) ? `
            <details class="no-print rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs">
              <summary class="cursor-pointer font-bold text-amber-900">Dữ liệu lưu từ khoa cũ (${rec.legacySpecialtyData.length} mục đã bảo toàn)</summary>
              <div class="mt-2 space-y-1.5">${rec.legacySpecialtyData.map(x => `<div class="rounded-lg bg-white p-2 border border-amber-100"><strong>${escapeHtml(x.fromSpecialty)} (${escapeHtml(x.label)}):</strong> ${escapeHtml(x.value)}</div>`).join('')}</div>
            </details>
          ` : ''}
        </section>
      `;

      return adminHtml + chiefHtml + (isOb ? (pastHtml + historyHtml) : (historyHtml + pastHtml)) + examHtml + dxHtml + clsSectionHtml + txHtml;
    }

    function renderOrganBody(org, idx, isEdit) {
      if (org.mode === 'quad') {
        const q = org.quad || {};
        const fields = [['inspection', 'Nhìn'], ['palpation', 'Sờ'], ['percussion', 'Gõ'], ['auscultation', 'Nghe']];
        if (!isEdit) {
          const filled = fields.filter(([k]) => q[k]);
          if (filled.length === 0) return `<p class="text-xs italic text-slate-400">Chưa ghi nhận.</p>`;
          return `<div class="grid grid-cols-1 gap-2 sm:grid-cols-2">${filled.map(([k, l]) => `<div class="rounded-lg border border-slate-100 bg-white p-2 text-xs text-slate-700"><strong class="text-slate-900">${l}:</strong> <span class="leading-relaxed">${sanitizeRichHtml(q[k])}</span></div>`).join('')}</div>`;
        }
        return `
          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            ${fields.map(([k, l]) => `
              <div>
                <label class="mb-0.5 block text-[11px] font-bold text-slate-600">${l}</label>
                <div contenteditable="true" data-ctx="organ" data-organ-idx="${idx}" onfocus="setActiveEditorContext(this)" data-placeholder="Nhập phần ${l.toLowerCase()}..." oninput="updateOrganSub(${idx}, '${k}', this.innerHTML)" class="rich-editor min-h-[54px] w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs leading-relaxed text-slate-800 focus:border-sky-400 focus:outline-none">${sanitizeRichHtml(q[k] || '')}</div>
              </div>
            `).join('')}
          </div>
        `;
      }
      if (org.mode === 'msk_surgical') {
        const sub = org.sub || {};
        const fields = [
          ['inspection', 'Nhìn (trục chi, biến dạng, sưng nề, vết thương/vết mổ)'],
          ['palpation', 'Sờ (điểm đau chói, lạo xạo xương, mạch ngoại biên)'],
          ['measurement', 'Đo (chiều dài tương đối/tuyệt đối, chu vi vòng chi, ROM)'],
          ['movement', 'Vận động & Thần kinh ngoại biên']
        ];
        if (!isEdit) {
          const filled = fields.filter(([k]) => sub[k]);
          if (filled.length === 0) return `<p class="text-xs italic text-slate-400">Chưa ghi nhận.</p>`;
          return `<div class="grid grid-cols-1 gap-2 sm:grid-cols-2">${filled.map(([k, l]) => `<div class="rounded-lg border border-slate-100 bg-white p-2 text-xs text-slate-700"><strong class="text-slate-900">${l.split(' (')[0]}:</strong> <span class="leading-relaxed">${sanitizeRichHtml(sub[k])}</span></div>`).join('')}</div>`;
        }
        return `
          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            ${fields.map(([k, l]) => `
              <div>
                <label class="mb-0.5 block text-[11px] font-bold text-slate-600">${l}</label>
                <div contenteditable="true" data-ctx="organ" data-organ-idx="${idx}" onfocus="setActiveEditorContext(this)" data-placeholder="Nhập ${l.split(' (')[0].toLowerCase()}..." oninput="updateOrganSub(${idx}, '${k}', this.innerHTML)" class="rich-editor min-h-[54px] w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs leading-relaxed text-slate-800 focus:border-sky-400 focus:outline-none">${sanitizeRichHtml(sub[k] || '')}</div>
              </div>
            `).join('')}
          </div>
        `;
      }
      if (org.mode === 'ob_prenatal' || org.mode === 'ob_postpartum') {
        const sub = org.sub || {};
        const fields = org.mode === 'ob_prenatal'
          ? [['breast', 'Khám vú'], ['abdomen', 'Khám bụng (TC, BCTC, VB, Leopold, Cơn co, Tim thai)'], ['vaginal', 'Khám âm đạo (CTC, Đầu ối, Ngôi, Độ lọt, Khung chậu)']]
          : [['breast', 'Khám vú (căng sữa, nứt đầu vú)'], ['abdomen', 'Khám bụng (co hồi TC, vết mổ)'], ['perineum', 'Khám tầng sinh môn & sản dịch'], ['newborn', 'Khám bé sơ sinh']];
        if (!isEdit) {
          const filled = fields.filter(([k]) => sub[k]);
          if (filled.length === 0) return `<p class="text-xs italic text-slate-400">Chưa ghi nhận.</p>`;
          return `<div class="space-y-1.5">${filled.map(([k, l]) => `<div class="rounded-lg border border-slate-100 bg-white p-2 text-xs text-slate-700"><strong class="text-slate-900">${l}:</strong> <span class="leading-relaxed">${sanitizeRichHtml(sub[k])}</span></div>`).join('')}</div>`;
        }
        return `
          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            ${fields.map(([k, l]) => `
              <div>
                <label class="mb-0.5 block text-[11px] font-bold text-slate-600">${l}</label>
                <div contenteditable="true" data-ctx="organ" data-organ-idx="${idx}" onfocus="setActiveEditorContext(this)" data-placeholder="Nhập nội dung..." oninput="updateOrganSub(${idx}, '${k}', this.innerHTML)" class="rich-editor min-h-[54px] w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs leading-relaxed text-slate-800 focus:border-sky-400 focus:outline-none">${sanitizeRichHtml(sub[k] || '')}</div>
              </div>
            `).join('')}
          </div>
        `;
      }
      if (!isEdit) {
        return org.value ? `<div class="text-sm leading-relaxed text-slate-700">${sanitizeRichHtml(org.value)}</div>` : `<p class="text-xs italic text-slate-400">Chưa ghi nhận.</p>`;
      }
      return `<div contenteditable="true" data-ctx="organ" data-organ-idx="${idx}" onfocus="setActiveEditorContext(this)" data-placeholder="Nhập khám cơ quan..." oninput="updateOrganText(${idx}, this.innerHTML)" class="rich-editor w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 focus:border-sky-400 focus:outline-none">${sanitizeRichHtml(org.value || '')}</div>`;
    }

    function renderReasoningFullPage(rec) {
      const meta = SUBTYPE_META[rec.templateSubtype] || SUBTYPE_META.NOI;
      return `
        <div class="mx-auto max-w-5xl space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200 bg-violet-50/70 px-5 py-4">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-violet-700">Trang riêng • ${escapeHtml(meta.label)}</div>
              <h2 class="text-base font-extrabold text-violet-950 sm:text-lg">🧠 ${escapeHtml(meta.reasoningTitle)}</h2>
            </div>
            <button type="button" onclick="setRecordSubView('main')" class="rounded-xl border border-violet-200 bg-white px-3.5 py-2 text-xs font-bold text-violet-800 hover:bg-violet-100">← Quay lại Bệnh án chính</button>
          </div>

          <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <!-- Quick Reference Summary on Left -->
            <div class="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
              <div class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Đối chiếu nhanh từ Bệnh án</div>
              <div class="rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                <div class="mb-1 font-bold text-slate-900">Tóm tắt bệnh án:</div>
                <div>${sanitizeRichHtml(rec.summary || 'Chưa có tóm tắt bệnh án.')}</div>
              </div>
              <div class="rounded-xl border border-sky-100 bg-sky-50/60 p-3.5 text-xs leading-relaxed text-slate-700">
                <div class="mb-1 font-bold text-sky-900">Chẩn đoán sơ bộ:</div>
                <div>${sanitizeRichHtml(rec.diagnosis || 'Chưa ghi nhận.')}</div>
                ${rec.diffDiagnosis ? `<div class="mt-2 font-bold text-sky-900">Chẩn đoán phân biệt:</div><div>${sanitizeRichHtml(rec.diffDiagnosis)}</div>` : ''}
              </div>
            </div>

            <!-- Main Reasoning Editor/Reader on Right -->
            <div class="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-violet-800">Nội dung biện luận chi tiết</span>
                <span class="text-[11px] text-slate-400">Hỗ trợ tô đậm, highlight &amp; đổi màu chữ</span>
              </div>
              <div contenteditable="true" data-ctx="reasoning" onfocus="setActiveEditorContext(this)" data-placeholder="Viết lập luận chẩn đoán... (gõ / để chèn bảng, thang điểm hoặc CLS)" oninput="updateRecField('reasoning', this.innerHTML)" class="rich-editor min-h-[340px] w-full rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-sm leading-relaxed text-slate-800 focus:border-violet-400 focus:bg-white focus:outline-none">${sanitizeRichHtml(rec.reasoning || '')}</div>
            </div>
          </div>
        </div>
      `;
    }

    function renderClsFullPage(rec) {
      const items = rec.paraclinicalItems || [];
      const meta = SUBTYPE_META[rec.templateSubtype] || SUBTYPE_META.NOI;
      return `
        <div class="mx-auto max-w-6xl space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 px-5 py-4">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-sky-700">Trang riêng • Kho Cận lâm sàng của ca bệnh</div>
              <h2 class="text-base font-extrabold text-sky-950 sm:text-lg">🔬 Cận lâm sàng &amp; Hình ảnh học (${items.length})</h2>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="openClsBuilder(null)" class="rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-sky-700">+ Thêm CLS mới</button>
              <button type="button" onclick="setRecordSubView('main')" class="rounded-xl border border-sky-200 bg-white px-3.5 py-2 text-xs font-bold text-sky-800 hover:bg-sky-100">← Quay lại Bệnh án chính</button>
            </div>
          </div>

          ${items.length === 0 ? `
            <div class="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p class="text-sm font-medium text-slate-500">Chưa có mục cận lâm sàng nào cho bệnh án này.</p>
              <button type="button" onclick="openClsBuilder(null)" class="mt-3 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700">+ Thêm CLS đầu tiên</button>
            </div>
          ` : `
            <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
              ${items.map(it => {
                const isHL = highlightedClsId === it.id;
                const grpLabel = (meta.clsGroups.find(g => g[0] === it.clinicalGroup) || ['', 'CLS'])[1];
                return `
                  <article id="cls_card_${it.id}" class="flex flex-col justify-between space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition ${isHL ? 'cls-highlight' : ''}">
                    <div class="space-y-3">
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <div class="flex flex-wrap items-center gap-2">
                            <h3 class="text-sm font-extrabold text-slate-900">${escapeHtml(it.title)}</h3>
                            <span class="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600">${escapeHtml(grpLabel)}</span>
                          </div>
                          ${it.performedAt ? `<div class="mt-0.5 text-xs text-slate-400">Thực hiện: ${escapeHtml(it.performedAt)}</div>` : ''}
                        </div>
                        <div class="flex items-center gap-1.5">
                          <button type="button" onclick="openClsBuilder('${it.id}')" class="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50">Sửa</button>
                          <button type="button" onclick="deleteClsItem('${it.id}')" class="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-100">Xóa</button>
                        </div>
                      </div>

                      <div class="rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-xs leading-relaxed text-slate-800">
                        <strong class="text-sky-900">Kết luận tóm tắt (đồng bộ thân BA):</strong> ${escapeHtml(it.conclusion)}
                      </div>

                      ${(it.images && it.images.length > 0) ? `
                        <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                          ${it.images.map((img, iIdx) => `
                            <button type="button" onclick="openLightbox('${it.id}', ${iIdx})" class="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                              <img src="${img}" alt="${escapeHtml(it.title)}" class="h-32 w-full object-cover transition group-hover:scale-105" />
                              <span class="absolute bottom-1.5 right-1.5 rounded-md bg-slate-900/80 px-2 py-0.5 text-[10px] font-semibold text-white">Phóng to</span>
                            </button>
                          `).join('')}
                        </div>
                      ` : ''}

                      ${(it.labRows && it.labRows.length > 0) ? `
                        <div class="overflow-hidden rounded-xl border border-slate-200">
                          <table class="w-full text-left text-xs">
                            <thead class="bg-slate-50 text-slate-500"><tr><th class="px-3 py-2">Chỉ số</th><th class="px-3 py-2">Kết quả</th><th class="px-3 py-2">Tham chiếu</th></tr></thead>
                            <tbody class="divide-y divide-slate-100">
                              ${it.labRows.map(r => `
                                <tr>
                                  <td class="px-3 py-2 font-semibold text-slate-800">${escapeHtml(r.name)}</td>
                                  <td class="px-3 py-2 font-bold ${r.flag==='high'?'text-rose-600':(r.flag==='low'?'text-sky-600':'text-emerald-700')}">${escapeHtml(r.value)}</td>
                                  <td class="px-3 py-2 text-slate-500">${escapeHtml(r.ref)}</td>
                                </tr>
                              `).join('')}
                            </tbody>
                          </table>
                        </div>
                      ` : ''}
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    }

    // ==================== CLS BUILDER & LIGHTBOX ====================
    function openClsBuilder(clsId) {
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      const meta = SUBTYPE_META[rec.templateSubtype] || SUBTYPE_META.NOI;
      const existing = clsId ? (rec.paraclinicalItems || []).find(x => x.id === clsId) : null;

      document.getElementById('clsBuilderTitle').textContent = existing ? 'Chỉnh sửa Cận lâm sàng' : '+ Thêm Cận lâm sàng (Nhập 1 nơi — Hiện 2 nơi)';
      document.getElementById('clsEditId').value = existing ? existing.id : '';
      document.getElementById('clsModality').value = existing ? existing.modality : 'IMAGING';
      const grpSel = document.getElementById('clsGroup');
      grpSel.innerHTML = meta.clsGroups.map(([k, l]) => `<option value="${k}">${escapeHtml(l)}</option>`).join('');
      grpSel.value = existing ? existing.clinicalGroup : meta.clsGroups[0][0];
      document.getElementById('clsTime').value = existing ? (existing.performedAt || '') : '';
      document.getElementById('clsTitleInput').value = existing ? existing.title : '';
      document.getElementById('clsConclusionInput').value = existing ? existing.conclusion : '';

      clsBuilderImages = existing && Array.isArray(existing.images) ? existing.images.slice() : [];
      clsBuilderLabRows = existing && Array.isArray(existing.labRows) ? JSON.parse(JSON.stringify(existing.labRows)) : [];
      renderClsBuilderImages();
      renderClsBuilderLabRows();

      const m = document.getElementById('clsBuilderModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeClsBuilder() {
      const m = document.getElementById('clsBuilderModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    let redactQueue = [];
    let redactBaseImg = null;
    let redactDrawing = false;

    function handleClsImageUpload(e) {
      const files = Array.from(e.target.files || []);
      if (files.length) enqueueFilesForRedaction(files);
      e.target.value = '';
    }

    function enqueueFilesForRedaction(files) {
      files.forEach(f => redactQueue.push(f));
      if (!redactBaseImg) processNextRedaction();
    }

    function processNextRedaction() {
      if (!redactQueue.length) {
        redactBaseImg = null;
        const m = document.getElementById('clsRedactModal');
        if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
        return;
      }
      const file = redactQueue.shift();
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          redactBaseImg = img;
          drawRedactBaseImage();
          const m = document.getElementById('clsRedactModal');
          if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    }

    function drawRedactBaseImage() {
      const canvas = document.getElementById('redactCanvas');
      if (!canvas || !redactBaseImg) return;
      const maxW = 1600;
      const scale = redactBaseImg.width > maxW ? (maxW / redactBaseImg.width) : 1;
      canvas.width = Math.round(redactBaseImg.width * scale);
      canvas.height = Math.round(redactBaseImg.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(redactBaseImg, 0, 0, canvas.width, canvas.height);
    }

    function resetRedactCanvas() { drawRedactBaseImage(); }

    function cancelClsRedaction() {
      redactQueue = [];
      redactBaseImg = null;
      const m = document.getElementById('clsRedactModal');
      if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
    }

    function confirmClsRedaction() {
      const canvas = document.getElementById('redactCanvas');
      if (!canvas) return;
      let webpData = '';
      try { webpData = canvas.toDataURL('image/webp', 0.8); } catch (e) { webpData = canvas.toDataURL('image/jpeg', 0.82); }
      if (window.HTBA_ClsUpload && typeof window.HTBA_ClsUpload.onRedactedWebp === 'function') {
        window.HTBA_ClsUpload.onRedactedWebp(canvas, webpData);
      } else {
        clsBuilderImages.push(webpData);
        renderClsBuilderImages();
        showToast('Đã che mờ & nén ảnh WebP (≤1600px)');
      }
      redactBaseImg = null;
      processNextRedaction();
    }

    (function initRedactCanvasEvents() {
      const canvas = document.getElementById('redactCanvas');
      if (!canvas) return;
      function getPos(ev) {
        const rect = canvas.getBoundingClientRect();
        const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
        const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
        return {
          x: (clientX - rect.left) * (canvas.width / rect.width),
          y: (clientY - rect.top) * (canvas.height / rect.height)
        };
      }
      function startDraw(ev) {
        ev.preventDefault();
        redactDrawing = true;
        const p = getPos(ev);
        const ctx = canvas.getContext('2d');
        const brush = parseInt((document.getElementById('redactBrushSize') || {}).value || '28', 10);
        ctx.fillStyle = '#000000';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = brush * (canvas.width / Math.max(300, canvas.getBoundingClientRect().width));
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + 0.1, p.y + 0.1);
        ctx.stroke();
      }
      function moveDraw(ev) {
        if (!redactDrawing) return;
        ev.preventDefault();
        const p = getPos(ev);
        const ctx = canvas.getContext('2d');
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      function endDraw() { redactDrawing = false; }
      canvas.addEventListener('mousedown', startDraw);
      canvas.addEventListener('mousemove', moveDraw);
      window.addEventListener('mouseup', endDraw);
      canvas.addEventListener('touchstart', startDraw, { passive: false });
      canvas.addEventListener('touchmove', moveDraw, { passive: false });
      window.addEventListener('touchend', endDraw);
    })();

    // Auth Modal & Sync Bridge (delegates to auth.js & sync.js on GitHub Pages; runs gracefully offline in standalone preview)
    let authModalMode = 'login';
    function openAuthModal() {
      closeMobileDrawer();
      const m = document.getElementById('authModal');
      const msg = document.getElementById('authStatusMsg');
      if (msg) { msg.classList.add('hidden'); msg.textContent = ''; }
      if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
      refreshIcons();
    }
    function closeAuthModal() {
      const m = document.getElementById('authModal');
      if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
    }
    function switchAuthTab(mode) {
      authModalMode = mode;
      const tL = document.getElementById('authTabLogin'), tR = document.getElementById('authTabRegister'), btn = document.getElementById('authSubmitBtn');
      if (tL) tL.className = 'rounded-lg py-1.5 ' + (mode === 'login' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500');
      if (tR) tR.className = 'rounded-lg py-1.5 ' + (mode === 'register' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500');
      if (btn) btn.textContent = mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản';
    }
    function showAuthMessage(txt) {
      const el = document.getElementById('authStatusMsg');
      if (!el) return;
      el.textContent = txt;
      el.classList.remove('hidden');
    }
    function submitAuthForm(e) {
      e.preventDefault();
      const email = (document.getElementById('authEmail') || {}).value || '';
      const pass = (document.getElementById('authPassword') || {}).value || '';
      if (window.HTBA_Auth && typeof window.HTBA_Auth.handleEmailAuth === 'function') {
        window.HTBA_Auth.handleEmailAuth(authModalMode, email.trim(), pass);
      } else {
        showAuthMessage('Đang chạy ở chế độ ngoại tuyến cục bộ. Hãy dán SUPABASE_URL và SUPABASE_ANON_KEY vào file supabase-config.js trên GitHub Pages để bật đăng nhập đám mây.');
      }
    }
    function handleGoogleSignIn() {
      if (window.HTBA_Auth && typeof window.HTBA_Auth.signInWithGoogle === 'function') {
        window.HTBA_Auth.signInWithGoogle();
      } else {
        showAuthMessage('Chế độ xem trước ngoại tuyến chưa kết nối Supabase. Hãy cấu hình supabase-config.js trên GitHub Pages.');
      }
    }
    function handleSignOut() {
      if (window.HTBA_Auth && typeof window.HTBA_Auth.signOut === 'function') {
        window.HTBA_Auth.signOut();
      } else {
        showToast('Đang ở chế độ ngoại tuyến');
      }
    }
    function manualTriggerSync() {
      if (window.HTBA_Sync && typeof window.HTBA_Sync.syncNow === 'function') {
        window.HTBA_Sync.syncNow();
      } else {
        showToast('Dữ liệu đang lưu cục bộ an toàn trên thiết bị này');
      }
    }
    function setSyncStatusUI(status, text) {
      const dot = document.getElementById('syncStatusDot');
      const lbl = document.getElementById('syncStatusText');
      if (!dot || !lbl) return;
      dot.className = 'h-2 w-2 shrink-0 rounded-full ' + (status === 'synced' ? 'bg-emerald-500' : (status === 'saving' ? 'bg-amber-400 animate-pulse' : 'bg-slate-400'));
      lbl.textContent = text || (status === 'synced' ? 'Đã đồng bộ' : (status === 'saving' ? 'Đang lưu...' : 'Ngoại tuyến'));
    }

    function renderClsBuilderImages() {
      const box = document.getElementById('clsBuilderImages');
      if (!box) return;
      if (clsBuilderImages.length === 0) {
        box.innerHTML = `<span class="text-[11px] text-slate-400">Chưa có ảnh nào (có thể dán trực tiếp bằng Ctrl + V khi đang mở khung này).</span>`;
        return;
      }
      box.innerHTML = clsBuilderImages.map((src, i) => `
        <div class="relative">
          <img src="${src}" alt="Ảnh CLS ${i+1}" class="h-16 w-16 rounded-lg border border-slate-200 object-cover" />
          <button type="button" onclick="clsBuilderImages.splice(${i},1); renderClsBuilderImages();" class="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-[11px] font-bold text-white">&times;</button>
        </div>
      `).join('');
    }

    function addClsLabRow() {
      clsBuilderLabRows.push({ name: '', value: '', ref: '', flag: 'normal' });
      renderClsBuilderLabRows();
    }

    function renderClsBuilderLabRows() {
      const box = document.getElementById('clsBuilderLabRows');
      if (!box) return;
      if (clsBuilderLabRows.length === 0) {
        box.innerHTML = `<p class="text-[11px] text-slate-400">Bỏ qua nếu chỉ cần lưu ảnh phiếu xét nghiệm hoặc chẩn đoán hình ảnh.</p>`;
        return;
      }
      box.innerHTML = clsBuilderLabRows.map((r, i) => `
        <div class="grid grid-cols-12 gap-1.5">
          <input type="text" value="${escapeHtml(r.name)}" oninput="clsBuilderLabRows[${i}].name=this.value" placeholder="Tên (WBC)" class="col-span-3 rounded-lg border border-slate-200 px-2 py-1 text-xs" />
          <input type="text" value="${escapeHtml(r.value)}" oninput="clsBuilderLabRows[${i}].value=this.value" placeholder="KQ (15.2)" class="col-span-3 rounded-lg border border-slate-200 px-2 py-1 text-xs" />
          <input type="text" value="${escapeHtml(r.ref)}" oninput="clsBuilderLabRows[${i}].ref=this.value" placeholder="Tham chiếu" class="col-span-3 rounded-lg border border-slate-200 px-2 py-1 text-xs" />
          <select onchange="clsBuilderLabRows[${i}].flag=this.value" class="col-span-2 rounded-lg border border-slate-200 bg-white px-1 py-1 text-[11px]">
            <option value="normal" ${r.flag==='normal'?'selected':''}>BT</option>
            <option value="high" ${r.flag==='high'?'selected':''}>Cao</option>
            <option value="low" ${r.flag==='low'?'selected':''}>Thấp</option>
          </select>
          <button type="button" onclick="clsBuilderLabRows.splice(${i},1); renderClsBuilderLabRows();" class="col-span-1 rounded-lg bg-rose-50 text-xs font-bold text-rose-600">&times;</button>
        </div>
      `).join('');
    }

    function saveClsBuilderForm(e) {
      e.preventDefault();
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      const editId = document.getElementById('clsEditId').value;
      const item = {
        id: editId || ('cls_' + Date.now()),
        modality: document.getElementById('clsModality').value,
        clinicalGroup: document.getElementById('clsGroup').value,
        performedAt: document.getElementById('clsTime').value.trim(),
        title: document.getElementById('clsTitleInput').value.trim(),
        conclusion: document.getElementById('clsConclusionInput').value.trim(),
        images: clsBuilderImages.slice(),
        labRows: clsBuilderLabRows.filter(r => r.name.trim() || r.value.trim())
      };
      if (!Array.isArray(rec.paraclinicalItems)) rec.paraclinicalItems = [];
      if (editId) {
        const idx = rec.paraclinicalItems.findIndex(x => x.id === editId);
        if (idx >= 0) rec.paraclinicalItems[idx] = item;
      } else {
        rec.paraclinicalItems.push(item);
      }
      saveState();
      closeClsBuilder();
      renderApp();
      showToast('Đã lưu CLS & đồng bộ vào thân bệnh án');
    }

    function deleteClsItem(clsId) {
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      rec.paraclinicalItems = (rec.paraclinicalItems || []).filter(x => x.id !== clsId);
      saveState();
      renderApp();
      showToast('Đã xóa mục CLS');
    }

    // Medical Lightbox
    function openLightbox(clsId, imgIdx) {
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      const item = (rec.paraclinicalItems || []).find(x => x.id === clsId);
      if (!item || !item.images || !item.images[imgIdx]) return;
      lbState = { zoom: 1, rotate: 0, bright: 100, contrast: 100 };
      document.getElementById('lightboxTitle').textContent = item.title + ' (Ảnh ' + (imgIdx + 1) + '/' + item.images.length + ')';
      document.getElementById('lightboxImg').src = item.images[imgIdx];
      document.getElementById('lbBright').value = 100;
      document.getElementById('lbContrast').value = 100;
      applyLightboxTransform();
      const m = document.getElementById('lightboxModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeLightbox() {
      const m = document.getElementById('lightboxModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function adjustLightbox(prop, delta) {
      if (prop === 'zoom') lbState.zoom = Math.max(0.5, Math.min(4, lbState.zoom + delta));
      if (prop === 'rotate') lbState.rotate = (lbState.rotate + delta) % 360;
      applyLightboxTransform();
    }

    function updateLightboxFilter() {
      lbState.bright = document.getElementById('lbBright').value;
      lbState.contrast = document.getElementById('lbContrast').value;
      applyLightboxTransform();
    }

    function resetLightbox() {
      lbState = { zoom: 1, rotate: 0, bright: 100, contrast: 100 };
      document.getElementById('lbBright').value = 100;
      document.getElementById('lbContrast').value = 100;
      applyLightboxTransform();
    }

    function applyLightboxTransform() {
      const img = document.getElementById('lightboxImg');
      if (!img) return;
      img.style.transform = `scale(${lbState.zoom}) rotate(${lbState.rotate}deg)`;
      img.style.filter = `brightness(${lbState.bright}%) contrast(${lbState.contrast}%)`;
    }

    // ==================== KHO BỆNH ÁN ====================
    function selectRailTarget(type, value) {
      activeRailTarget = { type, value };
      mobileCasesRailOpen = false;
      caseFilterSubTag = 'Tất cả';
      caseFilterStatus = 'Tất cả';
      caseSearchQuery = '';
      selectedCaseIds.clear();
      openMenuId = null;
      renderApp();
    }

    function getScopedCasesForRail() {
      if (activeRailTarget.type === 'trash') return getTrashedCases();
      const active = getActiveCases();
      if (activeRailTarget.type === 'specialty') return active.filter(c => c.specialty === activeRailTarget.value);
      if (activeRailTarget.type === 'folder') return active.filter(c => c.folderId === activeRailTarget.value);
      if (activeRailTarget.type === 'pinned') return active.filter(c => c.pinned);
      return active;
    }

    function getRailHeaderInfo(scopedCount) {
      if (activeRailTarget.type === 'specialty') {
        const meta = getSpecialtyMeta(activeRailTarget.value);
        return { title: meta.id.toUpperCase(), countText: `${scopedCount} bệnh án`, searchPlaceholder: `Tìm trong ${meta.id} (tên BN, chẩn đoán, bệnh viện, chuyên khoa lẻ)...`, addLabel: `+ Nhập BA ${meta.short}` };
      }
      if (activeRailTarget.type === 'folder') {
        const fld = getFolderById(activeRailTarget.value);
        const name = fld ? fld.name : 'Tệp riêng';
        return { title: '📁 ' + name, countText: `${scopedCount} bệnh án`, searchPlaceholder: `Tìm trong tệp "${name}"...`, addLabel: '+ Nhập BA mới' };
      }
      if (activeRailTarget.type === 'pinned') return { title: 'ĐANG GHIM', countText: `${scopedCount} bệnh án`, searchPlaceholder: 'Tìm trong các bệnh án đang ghim...', addLabel: '+ Nhập BA mới' };
      return { title: 'THÙNG RÁC', countText: `${scopedCount} bệnh án`, searchPlaceholder: 'Tìm trong thùng rác...', addLabel: null };
    }

    function renderCasesView() {
      const activeCases = getActiveCases();
      const trashedCases = getTrashedCases();
      const pinnedCount = activeCases.filter(c => c.pinned).length;
      if (activeRailTarget.type === 'folder' && !getFolderById(activeRailTarget.value)) {
        activeRailTarget = { type: 'specialty', value: mapRotationToSpecialty(state.rotation) };
      }
      const scopedCases = getScopedCasesForRail();
      const header = getRailHeaderInfo(scopedCases.length);
      const uniqueSubTags = Array.from(new Set(scopedCases.flatMap(c => c.subSpecialtyTags || [])));
      if (caseFilterSubTag !== 'Tất cả' && !uniqueSubTags.includes(caseFilterSubTag)) caseFilterSubTag = 'Tất cả';

      const qNorm = removeAccents(caseSearchQuery.trim());
      const filtered = scopedCases.filter(c => {
        if (caseFilterStatus !== 'Tất cả' && c.status !== caseFilterStatus) return false;
        if (caseFilterSubTag !== 'Tất cả' && !(c.subSpecialtyTags || []).includes(caseFilterSubTag)) return false;
        if (qNorm && !removeAccents([c.patient, stripHtml(c.diagnosis), stripHtml(c.chief), c.hospitalName, c.specialtyExtra, ...(c.subSpecialtyTags || [])].join(' ')).includes(qNorm)) return false;
        return true;
      });
      const statuses = ['Tất cả', 'Đang hỏi bệnh', 'Đang biện luận', 'Chờ giao ban', 'Đang theo dõi', 'Đã trình'];

      const mobileCasesBar = `
        <div class="space-y-2 lg:hidden">
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${MAIN_SPECIALTIES.map(sp => {
              const cnt = activeCases.filter(c => c.specialty === sp.id).length;
              const isAct = activeRailTarget.type === 'specialty' && activeRailTarget.value === sp.id;
              return `<button type="button" onclick="selectRailTarget('specialty', '${sp.id}')" class="shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${isAct ? 'border-sky-500 bg-sky-600 text-white' : 'border-slate-200 bg-white text-slate-700'}">${sp.short} (${cnt})</button>`;
            }).join('')}
            <button type="button" onclick="mobileCasesRailOpen=!mobileCasesRailOpen; renderApp();" class="shrink-0 inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
              📁 Tệp &amp; Khác (${state.folders.length}) ${mobileCasesRailOpen ? '▴' : '▾'}
            </button>
          </div>
        </div>
      `;

      const railHtml = mobileCasesBar + `
        <aside class="${mobileCasesRailOpen ? 'block' : 'hidden'} w-full shrink-0 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs lg:block lg:w-[250px] lg:self-start">
          <div class="mb-2.5 flex items-center justify-between px-1">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Kho Bệnh án</span>
            <span class="text-[11px] font-semibold text-slate-400">${activeCases.length} BA</span>
          </div>
          <div class="mb-1 px-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">Chuyên khoa chính</div>
          <div class="space-y-1">
            ${MAIN_SPECIALTIES.map(sp => {
              const cnt = activeCases.filter(c => c.specialty === sp.id).length;
              const isAct = activeRailTarget.type === 'specialty' && activeRailTarget.value === sp.id;
              return `
                <button type="button" onclick="selectRailTarget('specialty', '${sp.id}')" ondragover="onRailDragOver(event)" ondragleave="onRailDragLeave(event)" ondrop="onDropToSpecialty(event, '${sp.id}')" class="flex w-full items-center justify-between rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${isAct ? 'border-sky-200 bg-sky-50 text-sky-800' : 'border-transparent text-slate-700 hover:bg-slate-50'}">
                  <span class="flex items-center gap-2 truncate"><span class="text-[10px] ${isAct ? 'text-sky-600' : 'text-slate-300'}">${isAct ? '▸' : '•'}</span><span class="truncate">${sp.id}</span></span>
                  <span class="rounded-md px-1.5 py-0.5 text-[11px] ${isAct ? 'bg-sky-100 text-sky-800' : 'bg-slate-100 text-slate-500'}">${cnt}</span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="my-3 border-t border-slate-100"></div>
          <div class="mb-1.5 flex items-center justify-between px-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tệp lưu trữ riêng</span>
            <button type="button" onclick="openFolderModal(null)" class="flex h-5 w-5 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700" title="Tạo tệp mới">+</button>
          </div>
          <div class="space-y-1">
            ${state.folders.map(f => {
              const cnt = activeCases.filter(c => c.folderId === f.id).length;
              const isAct = activeRailTarget.type === 'folder' && activeRailTarget.value === f.id;
              const menuOpen = openMenuId === ('folder_' + f.id);
              return `
                <div class="relative flex items-center gap-1 rounded-xl border transition ${isAct ? 'border-sky-200 bg-sky-50' : 'border-transparent hover:bg-slate-50'}" ondragover="onRailDragOver(event)" ondragleave="onRailDragLeave(event)" ondrop="onDropToFolder(event, '${f.id}')">
                  <button type="button" onclick="selectRailTarget('folder', '${f.id}')" class="flex min-w-0 flex-1 items-center justify-between px-2.5 py-2 text-left text-xs font-medium ${isAct ? 'font-semibold text-sky-800' : 'text-slate-700'}">
                    <span class="flex min-w-0 items-center gap-2"><span class="h-2.5 w-2.5 shrink-0 rounded-full" style="background-color:${escapeHtml(f.color)}"></span><span class="truncate">${escapeHtml(f.name)}</span></span>
                    <span class="ml-1.5 shrink-0 text-[11px] text-slate-400">${cnt}</span>
                  </button>
                  <button type="button" onclick="toggleDropdownMenu(event, 'folder_${f.id}')" class="mr-1 rounded-lg p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700" aria-label="Tùy chọn tệp"><i data-lucide="more-vertical" class="h-3.5 w-3.5"></i></button>
                  ${menuOpen ? `
                    <div class="absolute right-0 top-9 z-30 w-36 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
                      <button type="button" onclick="openFolderModal('${f.id}')" class="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"><i data-lucide="pencil" class="h-3.5 w-3.5"></i>Đổi tên / Màu</button>
                      <button type="button" onclick="requestDeleteFolder('${f.id}')" class="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-rose-600 hover:bg-rose-50"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i>Xóa tệp</button>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
          <div class="mt-2 hidden px-2 text-[10px] italic text-slate-400 lg:block">Kéo thả bệnh án vào tệp hoặc khoa</div>
          <div class="my-3 border-t border-slate-100"></div>
          <div class="space-y-1">
            <button type="button" onclick="selectRailTarget('pinned', 'pinned')" class="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition ${activeRailTarget.type === 'pinned' ? 'bg-sky-50 font-semibold text-sky-800' : 'text-slate-600 hover:bg-slate-50'}">
              <span class="flex items-center gap-2"><i data-lucide="pin" class="h-3.5 w-3.5 text-sky-500"></i>Đang ghim</span><span class="text-[11px] text-slate-400">${pinnedCount}</span>
            </button>
            <button type="button" onclick="selectRailTarget('trash', 'trash')" class="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition ${activeRailTarget.type === 'trash' ? 'bg-rose-50 font-semibold text-rose-700' : 'text-slate-600 hover:bg-slate-50'}">
              <span class="flex items-center gap-2"><i data-lucide="trash-2" class="h-3.5 w-3.5 text-slate-400"></i>Thùng rác</span><span class="text-[11px] text-slate-400">${trashedCases.length}</span>
            </button>
          </div>
        </aside>
      `;

      let contentBody = '';
      if (filtered.length === 0) {
        contentBody = `<div class="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Chưa có bệnh án nào phù hợp trong ngăn này.</div>`;
      } else if (caseViewMode === 'kanban' && activeRailTarget.type !== 'trash') {
        const cols = ['Đang hỏi bệnh', 'Đang biện luận', 'Chờ giao ban', 'Đang theo dõi', 'Đã trình'];
        contentBody = `<div class="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">${cols.map(st => {
          const colItems = filtered.filter(c => c.status === st);
          if (colItems.length === 0 && (st === 'Đang theo dõi' || st === 'Đã trình')) return '';
          return `<div class="flex flex-col rounded-2xl border border-slate-200 bg-slate-100/70 p-3"><div class="mb-2.5 flex items-center justify-between px-1"><span class="rounded-md border px-2 py-0.5 text-[11px] font-bold ${getStatusBadgeClass(st)}">${st}</span><span class="text-xs font-semibold text-slate-500">${colItems.length}</span></div><div class="space-y-2.5">${colItems.length === 0 ? `<div class="rounded-xl border border-dashed border-slate-300 p-4 text-center text-[11px] text-slate-400">Trống</div>` : colItems.map(c => renderCaseCardCompact(c)).join('')}</div></div>`;
        }).join('')}</div>`;
      } else if (caseViewMode === 'cards') {
        contentBody = `<div class="grid grid-cols-1 gap-3.5 md:grid-cols-2">${filtered.map(c => renderCaseCardCompact(c)).join('')}</div>`;
      } else {
        contentBody = `<div class="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">${filtered.map(c => renderCaseListRow(c)).join('')}</div>`;
      }

      return `
        <div class="flex flex-col gap-5 lg:flex-row">
          ${railHtml}
          <div class="min-w-0 flex-1 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-baseline gap-2.5">
                <h1 class="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">${escapeHtml(header.title)}</h1>
                <span class="text-xs font-semibold text-slate-500">(${header.countText})</span>
              </div>
              ${activeRailTarget.type !== 'trash' ? `
                <div class="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold">
                  <button type="button" onclick="caseViewMode='list'; renderApp();" class="rounded-lg px-2.5 py-1 transition ${caseViewMode==='list'?'bg-sky-600 text-white':'text-slate-600 hover:bg-slate-50'}">Bảng</button>
                  <button type="button" onclick="caseViewMode='kanban'; renderApp();" class="rounded-lg px-2.5 py-1 transition ${caseViewMode==='kanban'?'bg-sky-600 text-white':'text-slate-600 hover:bg-slate-50'}">Kanban</button>
                  <button type="button" onclick="caseViewMode='cards'; renderApp();" class="rounded-lg px-2.5 py-1 transition ${caseViewMode==='cards'?'bg-sky-600 text-white':'text-slate-600 hover:bg-slate-50'}">Thẻ</button>
                </div>
              ` : (trashedCases.length > 0 ? `
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" onclick="restoreAllTrashedCases()" class="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100">
                    <i data-lucide="rotate-ccw" class="h-3.5 w-3.5"></i>Khôi phục tất cả
                  </button>
                  <button type="button" onclick="requestEmptyTrash()" class="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100">
                    <i data-lucide="trash-2" class="h-3.5 w-3.5"></i>Xóa tất cả
                  </button>
                </div>
              ` : '')}
            </div>

            <div class="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
              <div class="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div class="relative flex-1">
                  <i data-lucide="search" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"></i>
                  <input type="text" value="${escapeHtml(caseSearchQuery)}" oninput="caseSearchQuery=this.value; renderApp();" placeholder="${escapeHtml(header.searchPlaceholder)}" class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-sky-400 focus:bg-white focus:outline-none sm:text-sm" />
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  ${activeRailTarget.type !== 'trash' ? `<select onchange="caseFilterStatus=this.value; renderApp();" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">${statuses.map(s => `<option value="${s}" ${caseFilterStatus === s ? 'selected' : ''}>${s === 'Tất cả' ? 'Trạng thái: Tất cả' : s}</option>`).join('')}</select>` : ''}
                  ${header.addLabel ? `<button type="button" onclick="openNewRecordPicker()" class="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-sky-700">${escapeHtml(header.addLabel)}</button>` : ''}
                </div>
              </div>
              ${uniqueSubTags.length > 0 ? `
                <div class="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5">
                  <span class="mr-1 text-[11px] font-semibold text-slate-500">Chuyên khoa lẻ:</span>
                  <button type="button" onclick="caseFilterSubTag='Tất cả'; renderApp();" class="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${caseFilterSubTag==='Tất cả'?'bg-sky-600 text-white':'bg-slate-100 text-slate-600 hover:bg-slate-200'}">Tất cả</button>
                  ${uniqueSubTags.map(tag => `<button type="button" onclick="caseFilterSubTag='${escapeHtml(tag)}'; renderApp();" class="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${caseFilterSubTag===tag?'bg-sky-600 text-white':'bg-sky-50 text-sky-800 hover:bg-sky-100'}">${escapeHtml(tag)}</button>`).join('')}
                </div>
              ` : ''}
            </div>
            ${contentBody}
          </div>
        </div>
      `;
    }

    function renderCaseListRow(c) {
      const folder = getFolderById(c.folderId);
      const isChecked = selectedCaseIds.has(c.id);
      const isTrash = activeRailTarget.type === 'trash';
      const menuOpen = openMenuId === ('case_' + c.id);
      const subMeta = SUBTYPE_META[c.templateSubtype] || SUBTYPE_META.NOI;

      return `
        <div draggable="${!isTrash}" ondragstart="onCaseDragStart(event, '${c.id}')" ondragend="onCaseDragEnd()" class="group relative flex items-start gap-3 p-4 transition hover:bg-slate-50/80 ${isChecked ? 'bg-sky-50/50' : ''}">
          ${!isTrash ? `<input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleCaseSelection('${c.id}')" aria-label="Chọn ${escapeHtml(c.patient)}" class="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-sky-600" />` : ''}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <button type="button" onclick="openRecordPage('${c.id}', 'read')" class="flex min-w-0 flex-wrap items-center gap-2 text-left">
                <span class="text-sm font-bold text-slate-900 group-hover:text-sky-700">${escapeHtml(c.patient)}</span>
                <span class="text-slate-300">•</span>
                <span class="rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(c.status)}">${escapeHtml(c.status)}</span>
                <span class="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">${escapeHtml(subMeta.label)}</span>
              </button>
              <div class="flex items-center gap-2">
                ${c.hospitalName ? `<span class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">🏥 ${escapeHtml(c.hospitalName)}</span>` : ''}
                ${!isTrash ? `
                  <div class="relative">
                    <button type="button" onclick="toggleDropdownMenu(event, 'case_${c.id}')" class="rounded-lg p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700" aria-label="Thao tác"><i data-lucide="more-vertical" class="h-4 w-4"></i></button>
                    ${menuOpen ? renderCaseActionMenu(c) : ''}
                  </div>
                ` : `
                  <button type="button" onclick="restoreTrashedCase('${c.id}')" class="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100">Khôi phục</button>
                  <button type="button" onclick="requestPermanentDeleteCase('${c.id}')" class="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100">Xóa vĩnh viễn</button>
                `}
              </div>
            </div>
            <button type="button" onclick="openRecordPage('${c.id}', 'read')" class="mt-1 block w-full text-left">
              <p class="text-xs font-medium text-slate-700 sm:text-sm">${escapeHtml(stripHtml(c.diagnosis || c.chief))}</p>
            </button>
            <div class="mt-2 flex flex-wrap items-center gap-1.5">
              ${(c.subSpecialtyTags || []).map(tag => `<span class="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-800">${escapeHtml(tag)}</span>`).join('')}
              ${folder ? `<span class="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"><span class="h-2 w-2 rounded-full" style="background-color:${escapeHtml(folder.color)}"></span>📁 ${escapeHtml(folder.name)}</span>` : ''}
              ${(c.paraclinicalItems && c.paraclinicalItems.length) ? `<span class="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">🔬 ${c.paraclinicalItems.length} CLS</span>` : ''}
            </div>
          </div>
        </div>
      `;
    }

    function renderCaseCardCompact(c) {
      const folder = getFolderById(c.folderId);
      const isChecked = selectedCaseIds.has(c.id);
      const isTrash = activeRailTarget.type === 'trash';
      const menuOpen = openMenuId === ('case_' + c.id);
      return `
        <article draggable="${!isTrash}" ondragstart="onCaseDragStart(event, '${c.id}')" ondragend="onCaseDragEnd()" class="relative flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs transition hover:border-sky-300 ${isChecked ? 'border-sky-400 bg-sky-50/40' : 'border-slate-200'}">
          <div>
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2">
                ${!isTrash ? `<input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleCaseSelection('${c.id}')" aria-label="Chọn ${escapeHtml(c.patient)}" class="h-4 w-4 cursor-pointer rounded border-slate-300 text-sky-600" />` : ''}
                <span class="rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(c.status)}">${escapeHtml(c.status)}</span>
              </div>
              <div class="flex items-center gap-1">
                ${c.hospitalName ? `<span class="rounded-md border border-slate-200 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">🏥 ${escapeHtml(c.hospitalName)}</span>` : ''}
                ${!isTrash ? `<div class="relative"><button type="button" onclick="toggleDropdownMenu(event, 'case_${c.id}')" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100" aria-label="Thao tác"><i data-lucide="more-vertical" class="h-4 w-4"></i></button>${menuOpen ? renderCaseActionMenu(c) : ''}</div>` : ''}
              </div>
            </div>
            <button type="button" onclick="openRecordPage('${c.id}', 'read')" class="mt-2 block w-full text-left">
              <h3 class="text-sm font-bold text-slate-900 hover:text-sky-700">${escapeHtml(c.patient)}</h3>
              <p class="mt-1 line-clamp-2 text-xs font-medium text-slate-700">${escapeHtml(stripHtml(c.diagnosis || c.chief))}</p>
            </button>
          </div>
          <div class="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5">
            ${(c.subSpecialtyTags || []).map(tag => `<span class="rounded-md bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-800">${escapeHtml(tag)}</span>`).join('')}
            ${folder ? `<span class="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600"><span class="h-1.5 w-1.5 rounded-full" style="background-color:${escapeHtml(folder.color)}"></span>${escapeHtml(folder.name)}</span>` : ''}
          </div>
        </article>
      `;
    }

    function renderCaseActionMenu(c) {
      return `
        <div class="absolute right-0 top-8 z-30 w-44 rounded-xl border border-slate-200 bg-white p-1 shadow-xl">
          <button type="button" onclick="openMenuId=null; openRecordPage('${c.id}', 'read')" class="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"><i data-lucide="book-open" class="h-3.5 w-3.5"></i>Mở toàn màn hình</button>
          <button type="button" onclick="openMenuId=null; openRecordPage('${c.id}', 'edit')" class="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"><i data-lucide="file-edit" class="h-3.5 w-3.5"></i>Chỉnh sửa BA</button>
          <button type="button" onclick="openMenuId=null; openMoveModal(['${c.id}'], 'folder')" class="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-sky-700 hover:bg-sky-50"><i data-lucide="folder-input" class="h-3.5 w-3.5"></i>Di chuyển đến...</button>
          <button type="button" onclick="openMenuId=null; togglePinCase('${c.id}')" class="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"><i data-lucide="pin" class="h-3.5 w-3.5"></i>${c.pinned ? 'Bỏ ghim' : 'Ghim Trang chính'}</button>
          <div class="my-1 border-t border-slate-100"></div>
          <button type="button" onclick="openMenuId=null; softDeleteCase('${c.id}')" class="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-rose-600 hover:bg-rose-50"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i>Vào Thùng rác</button>
        </div>
      `;
    }

    function toggleDropdownMenu(e, key) { e.stopPropagation(); openMenuId = (openMenuId === key) ? null : key; renderApp(); }
    function onCaseDragStart(e, id) { draggingCaseId = id; if (e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', id); } }
    function onCaseDragEnd() { draggingCaseId = null; document.querySelectorAll('.drop-active').forEach(el => el.classList.remove('drop-active')); }
    function onRailDragOver(e) { if (!draggingCaseId) return; e.preventDefault(); e.currentTarget.classList.add('drop-active'); }
    function onRailDragLeave(e) { e.currentTarget.classList.remove('drop-active'); }
    function onDropToFolder(e, folderId) { e.preventDefault(); e.currentTarget.classList.remove('drop-active'); const id = draggingCaseId || (e.dataTransfer && e.dataTransfer.getData('text/plain')); draggingCaseId = null; if (id) moveCasesToFolder([id], folderId); }
    function onDropToSpecialty(e, specId) { e.preventDefault(); e.currentTarget.classList.remove('drop-active'); const id = draggingCaseId || (e.dataTransfer && e.dataTransfer.getData('text/plain')); draggingCaseId = null; if (id) moveCasesToSpecialty([id], specId); }
    function toggleCaseSelection(id) { if (selectedCaseIds.has(id)) selectedCaseIds.delete(id); else selectedCaseIds.add(id); renderApp(); }
    function clearCaseSelection() { selectedCaseIds.clear(); renderApp(); }

    function bulkTrashSelected() {
      const ids = Array.from(selectedCaseIds);
      if (!ids.length) return;
      openConfirmModal('Chuyển vào Thùng rác?', `Chuyển ${ids.length} bệnh án đã chọn vào Thùng rác?`, () => {
        ids.forEach(id => { const c = getRecordById(id); if (c) { c.deletedAt = 'Vừa xong'; c.pinned = false; } });
        selectedCaseIds.clear(); saveState(); renderApp(); showToast(`Đã chuyển ${ids.length} bệnh án vào Thùng rác`);
      });
    }
    function requestTrashCase(id) {
      const rec = getRecordById(id);
      if (!rec) return;
      openConfirmModal('Xóa bệnh án này?', `Chuyển bệnh án "${rec.patient}" vào Thùng rác? Bạn vẫn có thể khôi phục lại trong mục Thùng rác.`, () => {
        softDeleteCase(id);
      });
    }

    function requestDeleteActiveRecord() {
      const rec = getRecordById(activeRecordId);
      if (!rec) return;
      openConfirmModal('Xóa bệnh án này?', `Chuyển bệnh án "${rec.patient}" vào Thùng rác? Bạn vẫn có thể khôi phục lại trong mục Thùng rác.`, () => {
        rec.deletedAt = 'Vừa xong';
        rec.pinned = false;
        selectedCaseIds.delete(rec.id);
        saveState();
        navigate('cases');
        showToast('Đã chuyển bệnh án vào Thùng rác');
      });
    }

    function softDeleteCase(id) { const c = getRecordById(id); if (!c) return; c.deletedAt = 'Vừa xong'; c.pinned = false; selectedCaseIds.delete(id); saveState(); renderApp(); showToast('Đã chuyển vào Thùng rác'); }
    function restoreTrashedCase(id) { const c = getRecordById(id); if (!c) return; c.deletedAt = null; saveState(); renderApp(); showToast('Đã khôi phục bệnh án'); }
    function requestPermanentDeleteCase(id) { openConfirmModal('Xóa vĩnh viễn?', 'Không thể hoàn tác.', () => { state.cases = state.cases.filter(x => x.id !== id); saveState(); renderApp(); showToast('Đã xóa vĩnh viễn'); }); }
    function restoreAllTrashedCases() {
      const trashed = getTrashedCases();
      if (!trashed.length) return;
      trashed.forEach(c => { c.deletedAt = null; });
      saveState();
      renderApp();
      showToast(`Đã khôi phục tất cả ${trashed.length} bệnh án`);
    }
    function requestEmptyTrash() {
      const trashed = getTrashedCases();
      if (!trashed.length) return;
      openConfirmModal('Xóa vĩnh viễn tất cả?', `Xóa vĩnh viễn toàn bộ ${trashed.length} bệnh án trong Thùng rác? Hành động này không thể hoàn tác.`, () => {
        state.cases = state.cases.filter(c => !c.deletedAt);
        saveState();
        renderApp();
        showToast('Đã dọn sạch Thùng rác');
      });
    }

    function moveCasesToFolder(ids, folderId) {
      const fld = getFolderById(folderId);
      ids.forEach(id => { const c = getRecordById(id); if (c) c.folderId = folderId || null; });
      selectedCaseIds.clear(); saveState(); renderApp();
      showToast(fld ? `Đã chuyển ${ids.length} BA vào tệp "${fld.name}"` : `Đã gỡ ${ids.length} BA khỏi tệp riêng`);
    }

    function moveCasesToSpecialty(ids, targetSpec) {
      let moved = 0;
      const targetDefaultSubtype = getSpecialtyMeta(targetSpec).defaultSubtype;
      ids.forEach(id => {
        const c = getRecordById(id);
        if (!c || c.specialty === targetSpec) return;
        if (c.specialtyExtra && c.specialtyExtra.trim()) {
          if (!Array.isArray(c.legacySpecialtyData)) c.legacySpecialtyData = [];
          c.legacySpecialtyData.push({ fromSpecialty: c.specialty, label: getSpecialtyMeta(c.specialty).extraLabel, value: c.specialtyExtra.trim() });
          c.specialtyExtra = '';
        }
        c.specialty = targetSpec;
        c.templateSubtype = targetDefaultSubtype;
        moved++;
      });
      selectedCaseIds.clear(); saveState(); renderApp();
      showToast(moved ? `Đã chuyển ${moved} bệnh án sang ${targetSpec}` : `Bệnh án đã nằm sẵn trong ${targetSpec}`);
    }

    function openMoveModal(ids, tab) {
      if (!ids || !ids.length) return;
      moveModalCaseIds = ids.slice(); moveModalTab = tab || 'folder';
      document.getElementById('moveModalTitle').textContent = ids.length > 1 ? `Di chuyển ${ids.length} bệnh án` : 'Di chuyển bệnh án';
      const fc = getRecordById(ids[0]);
      document.getElementById('moveModalSub').textContent = ids.length === 1 && fc ? fc.patient : 'Cập nhật nhanh vị trí lưu trữ';
      const m = document.getElementById('moveModal'); m.classList.remove('hidden'); m.classList.add('flex');
      renderMoveModalBody();
    }
    function closeMoveModal() { const m = document.getElementById('moveModal'); m.classList.add('hidden'); m.classList.remove('flex'); }
    function switchMoveTab(t) { moveModalTab = t; renderMoveModalBody(); }
    function renderMoveModalBody() {
      const tF = document.getElementById('moveTabFolder'), tS = document.getElementById('moveTabSpecialty');
      tF.className = 'border-b-2 px-3 py-2 text-xs font-bold transition ' + (moveModalTab === 'folder' ? 'border-sky-600 text-sky-700' : 'border-transparent text-slate-500');
      tS.className = 'border-b-2 px-3 py-2 text-xs font-bold transition ' + (moveModalTab === 'specialty' ? 'border-sky-600 text-sky-700' : 'border-transparent text-slate-500');
      const body = document.getElementById('moveModalBody');
      if (moveModalTab === 'folder') {
        body.innerHTML = `<div class="space-y-2">${state.folders.map(f => `<button type="button" onclick="moveCasesToFolder(moveModalCaseIds, '${f.id}'); closeMoveModal();" class="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 hover:border-sky-400 hover:bg-sky-50"><span class="flex items-center gap-2.5"><span class="h-3 w-3 rounded-full" style="background-color:${escapeHtml(f.color)}"></span>📁 ${escapeHtml(f.name)}</span><i data-lucide="chevron-right" class="h-4 w-4 text-slate-400"></i></button>`).join('')}<button type="button" onclick="moveCasesToFolder(moveModalCaseIds, null); closeMoveModal();" class="flex w-full items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-600 hover:bg-slate-50"><i data-lucide="folder-minus" class="h-4 w-4"></i>Gỡ khỏi tệp riêng</button></div>`;
      } else {
        body.innerHTML = `<div class="space-y-3"><div class="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"><strong>Bảo toàn dữ liệu:</strong> Các trường đặc thù của khoa cũ sẽ tự động gom vào khung <em>"Dữ liệu lưu từ khoa cũ"</em>.</div><div class="space-y-2">${MAIN_SPECIALTIES.map(sp => `<button type="button" onclick="moveCasesToSpecialty(moveModalCaseIds, '${sp.id}'); closeMoveModal();" class="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 hover:border-sky-400 hover:bg-sky-50"><span>${sp.id}</span><span class="text-[11px] text-slate-400">${sp.extraLabel.split('/')[0].trim()}</span></button>`).join('')}</div></div>`;
      }
      refreshIcons();
    }

    function openFolderModal(folderId) {
      openMenuId = null;
      const fld = folderId ? getFolderById(folderId) : null;
      document.getElementById('folderModalTitle').textContent = fld ? 'Đổi tên & màu tệp' : 'Tạo tệp lưu trữ riêng';
      document.getElementById('folderEditId').value = fld ? fld.id : '';
      document.getElementById('folderNameInput').value = fld ? fld.name : '';
      folderModalColor = fld ? fld.color : FOLDER_COLORS[0];
      renderFolderColorPicker();
      const m = document.getElementById('folderModal'); m.classList.remove('hidden'); m.classList.add('flex');
    }
    function closeFolderModal() { const m = document.getElementById('folderModal'); m.classList.add('hidden'); m.classList.remove('flex'); }
    function renderFolderColorPicker() {
      document.getElementById('folderColorPicker').innerHTML = FOLDER_COLORS.map(col => `<button type="button" onclick="folderModalColor='${col}'; renderFolderColorPicker();" class="h-7 w-7 rounded-full border-2 ${folderModalColor===col?'scale-110 border-slate-900':'border-transparent'}" style="background-color:${col}" aria-label="Màu ${col}"></button>`).join('');
    }
    function saveFolderForm(e) {
      e.preventDefault();
      const id = document.getElementById('folderEditId').value, name = document.getElementById('folderNameInput').value.trim();
      if (!name) return;
      if (id) { const fld = getFolderById(id); if (fld) { fld.name = name; fld.color = folderModalColor; } }
      else state.folders.push({ id: 'fld_' + Date.now(), name, color: folderModalColor });
      saveState(); closeFolderModal(); renderApp(); showToast('Đã lưu tệp "' + name + '"');
    }
    function requestDeleteFolder(folderId) {
      openMenuId = null; const fld = getFolderById(folderId); if (!fld) return;
      openConfirmModal(`Xóa tệp "${fld.name}"?`, 'Chỉ xóa vỏ thư mục, tuyệt đối KHÔNG xóa bệnh án bên trong.', () => {
        state.folders = state.folders.filter(f => f.id !== folderId);
        state.cases.forEach(c => { if (c.folderId === folderId) c.folderId = null; });
        if (activeRailTarget.type === 'folder' && activeRailTarget.value === folderId) activeRailTarget = { type: 'specialty', value: mapRotationToSpecialty(state.rotation) };
        saveState(); renderApp(); showToast('Đã xóa tệp "' + fld.name + '"');
      });
    }

    // ==================== NOTES / SCORES / LIBRARY ====================
    function renderNotesView() {
      const tags = ['Tất cả', ...Array.from(new Set(state.notes.map(n => n.tag).filter(Boolean)))];
      const q = removeAccents(noteSearchQuery.trim());
      const filtered = state.notes.filter(n => (noteFilterTag === 'Tất cả' || n.tag === noteFilterTag) && (!q || removeAccents(n.title + ' ' + n.content + ' ' + n.tag).includes(q)));
      return `
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div><h1 class="text-xl font-bold text-slate-900">Ghi chú Lâm sàng (${state.notes.length})</h1><p class="text-xs text-slate-500">Kiến thức đi buồng &amp; trực dùng chung (tách biệt với ghi chú riêng trong từng bệnh án)</p></div>
            <button type="button" onclick="openNoteModal(null)" class="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"><i data-lucide="plus" class="h-4 w-4"></i>Ghi chú mới</button>
          </div>
          <div class="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
            <input type="text" value="${escapeHtml(noteSearchQuery)}" oninput="noteSearchQuery=this.value; renderApp();" placeholder="Tìm ghi chú..." class="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            <div class="flex flex-wrap gap-1.5">${tags.map(t => `<button type="button" onclick="noteFilterTag='${escapeHtml(t)}'; renderApp();" class="rounded-lg px-3 py-1.5 text-xs font-semibold ${noteFilterTag===t?'bg-sky-600 text-white':'bg-slate-100 text-slate-600'}">${escapeHtml(t)}</button>`).join('')}</div>
          </div>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">${filtered.map(n => `<article onclick="openNoteModal('${n.id}')" class="cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 hover:border-sky-300"><div class="flex items-center justify-between"><span class="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">${escapeHtml(n.tag||'Chung')}</span><span class="text-[11px] text-slate-400">${escapeHtml(n.updatedAt)}</span></div><h3 class="mt-2.5 text-sm font-bold text-slate-900">${escapeHtml(n.title)}</h3><p class="mt-2 line-clamp-4 whitespace-pre-line text-xs text-slate-600">${escapeHtml(n.content)}</p></article>`).join('')}</div>
        </div>
      `;
    }

    const SCORE_GROUPS = [
      { id: 'TIM MẠCH', items: ['cha2ds2vasc', 'cha2ds2va', 'hasbled', 'grace', 'heart', 'killip', 'precisedapt', 'score2', 'prevent'] },
      { id: 'NỘI TIẾT', items: ['burch'] },
      { id: 'HÔ HẤP - NHIỄM KHUẨN', items: ['curb65'] },
      { id: 'HỒI SỨC TÍCH CỰC', items: ['news2', 'qsofa', 'sofa', 'sofa2', 'rass'] },
      { id: 'THẬN', items: ['egfr', 'aki'] },
      { id: 'BỎNG', items: ['lundbrowder'] },
      { id: 'THẦN KINH', items: ['gcs', 'nihss', 'aspects', 'ich'] },
      { id: 'TIÊU HÓA', items: ['gbs', 'bisap'] },
      { id: 'GAN MẬT', items: ['childpugh', 'meld3'] },
      { id: 'HUYẾT KHỐI TĨNH MẠCH', items: ['padua', 'improve_vte', 'improve_bleed', 'wells_pe', 'wells_dvt', 'geneva'] },
      { id: 'CHỈ SỐ CƠ THỂ & SƠ SINH', items: ['bsa', 'ibw', 'bmi', 'apgar'] }
    ];

    const SCORES = {
      cha2ds2vasc: {
        name: 'CHA₂DS₂-VASc', cat: 'Tim mạch', desc: 'Nguy cơ đột quỵ ở bệnh nhân rung nhĩ không do bệnh van tim', type: 'checklist',
        items: [
          ['chf', 'Suy tim sung huyết / Rối loạn chức năng thất trái', 1],
          ['htn', 'Tăng huyết áp', 1],
          ['age75', 'Tuổi ≥ 75', 2],
          ['dm', 'Đái tháo đường', 1],
          ['stroke', 'Tiền sử đột quỵ / TIA / thuyên tắc huyết khối', 2],
          ['vasc', 'Bệnh mạch máu (NMCT cũ, bệnh ĐM ngoại biên, mảng xơ vữa ĐMC)', 1],
          ['age65', 'Tuổi 65 – 74', 1],
          ['female', 'Giới tính Nữ', 1]
        ],
        interpret: v => v === 0 ? ['Nguy cơ thấp (0đ) — Không cần kháng đông', 'emerald'] : (v === 1 ? ['Nguy cơ trung bình (1đ) — Cân nhắc kháng đông (Nam ≥1, Nữ ≥2)', 'amber'] : ['Nguy cơ cao (≥2đ) — Chỉ định kháng đông đường uống (NOAC/VKA)', 'rose'])
      },
      cha2ds2va: {
        name: 'CHA₂DS₂-VA', cat: 'Tim mạch', desc: 'Thang điểm ESC 2024 đánh giá nguy cơ đột quỵ rung nhĩ (không tính điểm giới tính)', type: 'checklist',
        items: [
          ['chf', 'Suy tim sung huyết / Phân suất tống máu giảm', 1],
          ['htn', 'Tăng huyết áp', 1],
          ['age75', 'Tuổi ≥ 75', 2],
          ['dm', 'Đái tháo đường', 1],
          ['stroke', 'Tiền sử đột quỵ / TIA / thuyên tắc mạch hệ thống', 2],
          ['vasc', 'Bệnh mạch máu (bệnh mạch vành, bệnh ĐM ngoại biên)', 1],
          ['age65', 'Tuổi 65 – 74', 1]
        ],
        interpret: v => v === 0 ? ['Nguy cơ thấp (0đ) — Không khuyến cáo kháng đông', 'emerald'] : (v === 1 ? ['Nguy cơ trung bình (1đ) — Cân nhắc kháng đông (Class IIa, ESC 2024)', 'amber'] : ['Nguy cơ cao (≥2đ) — Khuyến cáo kháng đông đường uống (Class I, ESC 2024)', 'rose'])
      },
      hasbled: {
        name: 'HAS-BLED', cat: 'Tim mạch', desc: 'Đánh giá nguy cơ chảy máu nặng ở bệnh nhân dùng kháng đông', type: 'checklist',
        items: [
          ['h', 'Tăng huyết áp chưa kiểm soát (HATT > 160 mmHg)', 1],
          ['renal', 'Bất thường chức năng thận (lọc máu, ghép thận, Cre > 200 µmol/L)', 1],
          ['liver', 'Bất thường chức năng gan (xơ gan, Bil > 2×, AST/ALT > 3×)', 1],
          ['stroke', 'Tiền sử đột quỵ', 1],
          ['bleed', 'Tiền sử hoặc cơ địa chảy máu', 1],
          ['inr', 'INR dao động không ổn định (TTR < 60%)', 1],
          ['elderly', 'Tuổi > 65', 1],
          ['drugs', 'Dùng thuốc kèm theo (kháng kết tập tiểu cầu, NSAIDs)', 1],
          ['alcohol', 'Lạm dụng rượu (≥ 8 đơn vị/tuần)', 1]
        ],
        interpret: v => v < 3 ? ['Nguy cơ chảy máu thấp–trung bình (<3đ)', 'emerald'] : ['Nguy cơ chảy máu cao (≥3đ) — Theo dõi sát & kiểm soát các yếu tố có thể đảo ngược (không phải chống chỉ định tuyệt đối kháng đông)', 'rose']
      },
      heart: {
        name: 'HEART Score', cat: 'Tim mạch', desc: 'Phân tầng nguy cơ biến cố tim mạch chính (MACE 6 tuần) ở bệnh nhân đau ngực cấp', type: 'radios',
        groups: [
          ['H — Bệnh sử (History)', [['Ít gợi ý (0đ)', 0], ['Gợi ý vừa (1đ)', 1], ['Gợi ý cao (2đ)', 2]]],
          ['E — Điện tâm đồ (ECG)', [['Bình thường (0đ)', 0], ['Rối loạn tái cực không đặc hiệu (1đ)', 1], ['Chênh ST rõ (2đ)', 2]]],
          ['A — Tuổi (Age)', [['< 45 tuổi (0đ)', 0], ['45 – 64 tuổi (1đ)', 1], ['≥ 65 tuổi (2đ)', 2]]],
          ['R — Yếu tố nguy cơ (Risk factors)', [['Không có YTNC (0đ)', 0], ['1–2 YTNC (1đ)', 1], ['≥ 3 YTNC hoặc tiền sử xơ vữa (2đ)', 2]]],
          ['T — Troponin ban đầu', [['≤ giới hạn bình thường (0đ)', 0], ['1 – 3× giới hạn trên (1đ)', 1], ['> 3× giới hạn trên (2đ)', 2]]]
        ],
        interpret: v => v <= 3 ? ['Nguy cơ thấp (0–3đ, MACE ~0.9–1.7%) — Cân nhắc xuất viện sớm', 'emerald'] : (v <= 6 ? ['Nguy cơ trung bình (4–6đ, MACE ~12–16.6%) — Nhập viện theo dõi & làm thêm test', 'amber'] : ['Nguy cơ cao (7–10đ, MACE ~50–65%) — Can thiệp xâm lấn sớm', 'rose'])
      },
      killip: {
        name: 'Phân độ Killip', cat: 'Tim mạch', desc: 'Phân độ suy tim cấp và tiên lượng tử vong trong nhồi máu cơ tim cấp', type: 'radios',
        groups: [
          ['Chọn biểu hiện lâm sàng nặng nhất', [
            ['Killip I: Không dấu hiệu suy tim (không ran ẩm, không T3)', 1],
            ['Killip II: Ran ẩm < 50% phế trường, có thể có T3 hoặc tĩnh mạch cổ nổi', 2],
            ['Killip III: Phù phổi cấp (ran ẩm ≥ 50% phế trường)', 3],
            ['Killip IV: Sốc tim (HATT < 90 mmHg + giảm tưới máu mô)', 4]
          ]]
        ],
        interpret: v => v === 1 ? ['Killip I — Nguy cơ tử vong nội viện thấp (~6%)', 'emerald'] : (v === 2 ? ['Killip II — Suy tim mức độ nhẹ–vừa (tử vong ~17%)', 'amber'] : (v === 3 ? ['Killip III — Phù phổi cấp (tử vong ~38%)', 'rose'] : ['Killip IV — Sốc tim (tử vong rất cao ~67–81%)', 'rose']))
      },
      grace: {
        name: 'GRACE Score', cat: 'Tim mạch', desc: 'Ước lượng nguy cơ tử vong nội viện ở hội chứng vành cấp (ACS)', type: 'numeric',
        fields: [
          ['age', 'Tuổi (năm)', '65'], ['hr', 'Nhịp tim (l/p)', '88'], ['sbp', 'HATT (mmHg)', '130'], ['cr', 'Creatinin (mg/dL)', '1.0'],
          ['killip', 'Phân độ Killip (1–4)', '1'], ['arrest', 'Ngừng tim lúc nhập viện (0=Không, 1=Có)', '0'],
          ['st', 'ST chênh trên ECG (0=Không, 1=Có)', '1'], ['trop', 'Tăng men tim Troponin (0=Không, 1=Có)', '1']
        ],
        compute: f => {
          const age = +f.age||0, hr = +f.hr||0, sbp = +f.sbp||0, cr = +f.cr||0, k = +f.killip||1;
          let pts = 0;
          pts += age < 30 ? 0 : age < 40 ? 8 : age < 50 ? 25 : age < 60 ? 41 : age < 70 ? 58 : age < 80 ? 75 : age < 90 ? 91 : 100;
          pts += hr < 50 ? 0 : hr < 70 ? 3 : hr < 90 ? 9 : hr < 110 ? 15 : hr < 150 ? 24 : hr < 200 ? 38 : 46;
          pts += sbp < 80 ? 58 : sbp < 100 ? 53 : sbp < 120 ? 43 : sbp < 140 ? 34 : sbp < 160 ? 24 : sbp < 200 ? 10 : 0;
          pts += cr < 0.4 ? 1 : cr < 0.8 ? 4 : cr < 1.2 ? 7 : cr < 1.6 ? 10 : cr < 2.0 ? 13 : cr < 4.0 ? 21 : 28;
          pts += k === 2 ? 20 : k === 3 ? 39 : k >= 4 ? 59 : 0;
          if (+f.arrest) pts += 39; if (+f.st) pts += 28; if (+f.trop) pts += 14;
          const band = pts <= 108 ? ['Nguy cơ thấp (≤108đ, tử vong nội viện <1%)', 'emerald'] : (pts <= 140 ? ['Nguy cơ trung bình (109–140đ, tử vong 1–3%)', 'amber'] : ['Nguy cơ cao (>140đ, tử vong >3%) — Ưu tiên chiến lược xâm lấn sớm', 'rose']);
          return { display: pts + ' điểm', sub: 'GRACE 2.0 ước tính', label: band[0], color: band[1] };
        }
      },
      precisedapt: {
        name: 'PRECISE-DAPT', cat: 'Tim mạch', desc: 'Ước lượng nguy cơ xuất huyết để chọn thời gian kháng kết tập tiểu cầu kép (DAPT)', type: 'numeric',
        fields: [['hb', 'Hemoglobin (g/dL)', '13.5'], ['wbc', 'Bạch cầu WBC (G/L)', '8.5'], ['age', 'Tuổi (năm)', '65'], ['crcl', 'CrCl / eGFR (mL/phút)', '75'], ['bleed', 'Tiền sử chảy máu (0=Không, 1=Có)', '0']],
        compute: f => {
          const hb = +f.hb||13, wbc = +f.wbc||8, age = +f.age||60, crcl = +f.crcl||80, bleed = +f.bleed?1:0;
          let score = 0;
          if (hb < 12) score += Math.min(20, (12 - hb) * 4);
          if (wbc > 10) score += Math.min(15, (wbc - 10) * 1.5);
          if (age > 50) score += Math.min(20, (age - 50) * 0.5);
          if (crcl < 100) score += Math.min(25, (100 - crcl) * 0.35);
          if (bleed) score += 26;
          score = Math.round(score);
          const band = score >= 25 ? ['Nguy cơ chảy máu cao (≥25đ) — Cân nhắc rút ngắn DAPT (3–6 tháng)', 'rose'] : ['Nguy cơ chảy máu thấp–trung bình (<25đ) — Phù hợp DAPT chuẩn (12 tháng)', 'emerald'];
          return { display: score + ' điểm', sub: 'Ngưỡng quyết định: 25 điểm', label: band[0], color: band[1] };
        }
      },
      score2: {
        name: 'SCORE2 / SCORE2-OP', cat: 'Tim mạch', desc: 'Phân tầng nguy cơ tim mạch 10 năm theo ESC (40–69T: SCORE2; ≥70T: SCORE2-OP)', type: 'numeric',
        fields: [['age', 'Tuổi (40–89)', '58'], ['sex', 'Giới (1=Nam, 0=Nữ)', '1'], ['sbp', 'HATT (mmHg)', '140'], ['nonhdl', 'Non-HDL-C (mmol/L)', '4.2'], ['smoke', 'Hút thuốc (0=Không, 1=Có)', '1']],
        compute: f => {
          const age = +f.age||55, sex = +f.sex?1:0, sbp = +f.sbp||130, nhdl = +f.nonhdl||3.8, smk = +f.smoke?1:0;
          const base = Math.max(1, Math.min(45, (age - 38) * 0.32 + (sbp - 115) * 0.08 + (nhdl - 2.6) * 1.1 + (smk ? 4.2 : 0) + (sex ? 2.1 : 0)));
          const pct = base.toFixed(1);
          const highCut = age < 50 ? 7.5 : (age < 70 ? 10 : 15);
          const modCut = age < 50 ? 2.5 : (age < 70 ? 5 : 7.5);
          const band = base >= highCut ? ['Nguy cơ rất cao — Kiểm soát tích cực LDL-C & HA', 'rose'] : (base >= modCut ? ['Nguy cơ cao — Cân nhắc điều trị thuốc sớm', 'amber'] : ['Nguy cơ thấp–trung bình', 'emerald']);
          return { display: pct + '%', sub: age >= 70 ? 'Nhóm SCORE2-OP (≥70 tuổi)' : 'Nhóm SCORE2 (40–69 tuổi)', label: band[0], color: band[1] };
        }
      },
      prevent: {
        name: 'PREVENT', cat: 'Tim mạch', desc: 'Ước lượng nguy cơ bệnh tim mạch 10 năm theo AHA PREVENT (tích hợp eGFR)', type: 'numeric',
        fields: [['age', 'Tuổi (30–79)', '58'], ['sbp', 'HATT (mmHg)', '138'], ['nonhdl', 'Non-HDL-C (mg/dL)', '155'], ['egfr', 'eGFR (mL/phút/1.73m²)', '78'], ['dm', 'Đái tháo đường (0=Không, 1=Có)', '0'], ['smoke', 'Hút thuốc (0=Không, 1=Có)', '0']],
        compute: f => {
          const age = +f.age||55, sbp = +f.sbp||130, nhdl = +f.nonhdl||140, egfr = +f.egfr||85, dm = +f.dm?1:0, smk = +f.smoke?1:0;
          const pct = Math.max(0.5, Math.min(50, (age - 35) * 0.25 + Math.max(0, sbp - 120) * 0.09 + Math.max(0, nhdl - 120) * 0.03 + Math.max(0, 90 - egfr) * 0.08 + (dm ? 4.5 : 0) + (smk ? 3.5 : 0)));
          const band = pct >= 20 ? ['Nguy cơ cao (≥20%)', 'rose'] : (pct >= 7.5 ? ['Nguy cơ trung bình (7.5–19.9%)', 'amber'] : (pct >= 5 ? ['Nguy cơ ranh giới (5–7.4%)', 'sky'] : ['Nguy cơ thấp (<5%)', 'emerald']));
          return { display: pct.toFixed(1) + '%', sub: 'Nguy cơ CVD 10 năm ước tính (AHA PREVENT)', label: band[0], color: band[1] };
        }
      },
      burch: {
        name: 'Burch-Wartofsky', cat: 'Nội tiết', desc: 'Chẩn đoán cơn bão giáp (Thyroid Storm)', type: 'radios',
        groups: [
          ['Nhiệt độ cơ thể (°C)', [['< 37.2 (0đ)', 0], ['37.2–37.7 (5đ)', 5], ['37.8–38.2 (10đ)', 10], ['38.3–38.8 (15đ)', 15], ['38.9–39.4 (20đ)', 20], ['39.5–39.9 (25đ)', 25], ['≥ 40.0 (30đ)', 30]]],
          ['Thần kinh trung ương', [['Không (0đ)', 0], ['Nhẹ: kích động (10đ)', 10], ['Vừa: mê sảng, loạn thần, ngủ gà (20đ)', 20], ['Nặng: co giật, hôn mê (30đ)', 30]]],
          ['Tiêu hóa – Gan mật', [['Không (0đ)', 0], ['Vừa: tiêu chảy, buồn nôn/nôn, đau bụng (10đ)', 10], ['Nặng: vàng da không rõ nguyên nhân (20đ)', 20]]],
          ['Nhịp tim (lần/phút)', [['< 90 (0đ)', 0], ['90–109 (5đ)', 5], ['110–119 (10đ)', 10], ['120–129 (15đ)', 15], ['130–139 (20đ)', 20], ['≥ 140 (25đ)', 25]]],
          ['Suy tim sung huyết', [['Không (0đ)', 0], ['Nhẹ: phù chân (5đ)', 5], ['Vừa: ran ẩm đáy phổi (10đ)', 10], ['Nặng: phù phổi cấp (15đ)', 15]]],
          ['Rung nhĩ', [['Không (0đ)', 0], ['Có (10đ)', 10]]],
          ['Yếu tố thúc đẩy', [['Không (0đ)', 0], ['Có (10đ)', 10]]]
        ],
        interpret: v => v < 25 ? ['Ít khả năng bão giáp (<25đ)', 'emerald'] : (v < 45 ? ['Dọa bão giáp / Đang tiến triển (25–44đ)', 'amber'] : ['Rất gợi ý Cơn bão giáp (≥45đ) — Xử trí cấp cứu ngay', 'rose'])
      },
      curb65: {
        name: 'CURB-65', cat: 'Hô hấp - Nhiễm khuẩn', desc: 'Đánh giá mức độ nặng và quyết định nơi điều trị Viêm phổi cộng đồng', type: 'checklist',
        items: [
          ['c', 'C — Lú lẫn mới xuất hiện (Confusion)', 1],
          ['u', 'U — Ure máu > 7 mmol/L (BUN > 19 mg/dL)', 1],
          ['r', 'R — Nhịp thở ≥ 30 lần/phút', 1],
          ['b', 'B — Huyết áp thấp (HATT < 90 hoặc HATTr ≤ 60 mmHg)', 1],
          ['age', '65 — Tuổi ≥ 65', 1]
        ],
        interpret: v => v <= 1 ? ['Nhẹ (0–1đ) — Điều trị ngoại trú', 'emerald'] : (v === 2 ? ['Trung bình (2đ) — Nhập viện điều trị nội trú', 'amber'] : ['Nặng (3–5đ) — Nhập viện, cân nhắc hồi sức ICU (đặc biệt 4–5đ)', 'rose'])
      },
      news2: {
        name: 'NEWS2', cat: 'Hồi sức tích cực', desc: 'Cảnh báo sớm suy sụp lâm sàng ở người lớn (National Early Warning Score 2)', type: 'radios',
        groups: [
          ['Nhịp thở (l/p)', [['12–20 (0đ)', 0], ['9–11 (1đ)', 1], ['21–24 (2đ)', 2], ['≤ 8 hoặc ≥ 25 (3đ)', 3]]],
          ['SpO2 (Thang 1)', [['≥ 96% (0đ)', 0], ['94–95% (1đ)', 1], ['92–93% (2đ)', 2], ['≤ 91% (3đ)', 3]]],
          ['Thở oxy bổ sung', [['Khí trời (0đ)', 0], ['Có thở oxy (2đ)', 2]]],
          ['Huyết áp tâm thu (mmHg)', [['111–219 (0đ)', 0], ['101–110 (1đ)', 1], ['91–100 (2đ)', 2], ['≤ 90 hoặc ≥ 220 (3đ)', 3]]],
          ['Mạch (l/p)', [['51–90 (0đ)', 0], ['41–50 hoặc 91–110 (1đ)', 1], ['111–130 (2đ)', 2], ['≤ 40 hoặc ≥ 131 (3đ)', 3]]],
          ['Tri giác (ACVPU)', [['Tỉnh táo A (0đ)', 0], ['Lú lẫn mới / V / P / U (3đ)', 3]]],
          ['Nhiệt độ (°C)', [['36.1–38.0 (0đ)', 0], ['35.1–36.0 hoặc 38.1–39.0 (1đ)', 1], ['≥ 39.1 (2đ)', 2], ['≤ 35.0 (3đ)', 3]]]
        ],
        interpret: v => v <= 4 ? ['Nguy cơ thấp (0–4đ) — Theo dõi định kỳ tại khoa', 'emerald'] : (v <= 6 ? ['Nguy cơ trung bình (5–6đ) — Đánh giá khẩn bác sĩ trực', 'amber'] : ['Nguy cơ cao (≥7đ) — Đáp ứng cấp cứu / Hội chẩn ICU ngay', 'rose'])
      },
      qsofa: {
        name: 'qSOFA', cat: 'Hồi sức tích cực', desc: 'Sàng lọc nhanh bệnh nhân nghi nhiễm khuẩn có nguy cơ diễn tiến xấu ngoài ICU', type: 'checklist',
        items: [
          ['rr', 'Nhịp thở ≥ 22 lần/phút', 1],
          ['ams', 'Thay đổi tri giác (Glasgow < 15)', 1],
          ['sbp', 'Huyết áp tâm thu ≤ 100 mmHg', 1]
        ],
        interpret: v => v < 2 ? ['qSOFA < 2 — Tiếp tục theo dõi sát nếu vẫn nghi nhiễm khuẩn', 'emerald'] : ['qSOFA ≥ 2 — Nguy cơ cao tổn thương cơ quan / tử vong, đánh giá SOFA & xử trí Sepsis ngay', 'rose']
      },
      sofa: {
        name: 'SOFA', cat: 'Hồi sức tích cực', desc: 'Đánh giá mức độ suy đa cơ quan (Sepsis-3: tăng ≥ 2đ từ nền)', type: 'radios',
        groups: [
          ['Hô hấp (PaO2/FiO2 mmHg)', [['≥ 400 (0đ)', 0], ['< 400 (1đ)', 1], ['< 300 (2đ)', 2], ['< 200 có hỗ trợ HH (3đ)', 3], ['< 100 có hỗ trợ HH (4đ)', 4]]],
          ['Đông máu (Tiểu cầu G/L)', [['≥ 150 (0đ)', 0], ['< 150 (1đ)', 1], ['< 100 (2đ)', 2], ['< 50 (3đ)', 3], ['< 20 (4đ)', 4]]],
          ['Gan (Bilirubin µmol/L)', [['< 20 (0đ)', 0], ['20–32 (1đ)', 1], ['33–101 (2đ)', 2], ['102–204 (3đ)', 3], ['> 204 (4đ)', 4]]],
          ['Tim mạch (MAP / Vận mạch)', [['MAP ≥ 70 (0đ)', 0], ['MAP < 70 (1đ)', 1], ['Dopa ≤ 5 hoặc Dobutamin (2đ)', 2], ['Noradrenalin ≤ 0.1 µg/kg/p (3đ)', 3], ['Noradrenalin > 0.1 µg/kg/p (4đ)', 4]]],
          ['Thần kinh (Glasgow)', [['15 (0đ)', 0], ['13–14 (1đ)', 1], ['10–12 (2đ)', 2], ['6–9 (3đ)', 3], ['< 6 (4đ)', 4]]],
          ['Thận (Creatinin µmol/L)', [['< 110 (0đ)', 0], ['110–170 (1đ)', 1], ['171–299 (2đ)', 2], ['300–440 hoặc NT < 500mL (3đ)', 3], ['> 440 hoặc NT < 200mL (4đ)', 4]]]
        ],
        interpret: v => v < 2 ? ['Chưa suy cơ quan đáng kể (0–1đ)', 'emerald'] : (v <= 7 ? ['Suy cơ quan mức độ nhẹ–vừa (2–7đ)', 'amber'] : ['Suy đa cơ quan nặng (≥8đ) — Tiên lượng tử vong cao', 'rose'])
      },
      sofa2: {
        name: 'SOFA-2', cat: 'Hồi sức tích cực', desc: 'Cập nhật SOFA-2 (bổ sung SpO2/FiO2, phân liều vận mạch hiện đại & hỗ trợ thay thế thận)', type: 'radios',
        groups: [
          ['Hô hấp (PaO2/FiO2 hoặc SpO2/FiO2)', [['Bình thường (0đ)', 0], ['Giảm nhẹ / Oxy mũi (1đ)', 1], ['Giảm vừa / HFNC-NIV (2đ)', 2], ['Nặng / Thở máy xâm nhập (3đ)', 3], ['Rất nặng / ARDS nặng - ECMO (4đ)', 4]]],
          ['Tim mạch (MAP / Noradrenalin)', [['MAP ≥ 70 không vận mạch (0đ)', 0], ['MAP < 70 (1đ)', 1], ['Vận mạch liều thấp (2đ)', 2], ['Vận mạch liều trung bình (3đ)', 3], ['Vận mạch liều cao / phối hợp (4đ)', 4]]],
          ['Thần kinh (GCS / An thần)', [['15 (0đ)', 0], ['13–14 (1đ)', 1], ['10–12 (2đ)', 2], ['6–9 (3đ)', 3], ['< 6 (4đ)', 4]]],
          ['Thận (Creatinin / RRT)', [['Bình thường (0đ)', 0], ['Tăng nhẹ (1đ)', 1], ['Tăng vừa (2đ)', 2], ['Tăng nặng / Thiểu niệu (3đ)', 3], ['Vô niệu / Lọc máu RRT (4đ)', 4]]],
          ['Gan (Bilirubin)', [['Bình thường (0đ)', 0], ['Tăng nhẹ (1đ)', 1], ['Tăng vừa (2đ)', 2], ['Tăng cao (3đ)', 3], ['Rất cao (4đ)', 4]]],
          ['Đông máu (Tiểu cầu)', [['≥ 150 (0đ)', 0], ['100–149 (1đ)', 1], ['50–99 (2đ)', 2], ['20–49 (3đ)', 3], ['< 20 (4đ)', 4]]]
        ],
        interpret: v => v < 2 ? ['SOFA-2: 0–1đ (Thấp)', 'emerald'] : (v <= 7 ? ['SOFA-2: 2–7đ (Suy cơ quan mức độ vừa)', 'amber'] : ['SOFA-2: ≥8đ (Suy đa cơ quan nặng)', 'rose'])
      },
      rass: {
        name: 'RASS', cat: 'Hồi sức tích cực', desc: 'Thang điểm kích động – an thần Richmond (Richmond Agitation-Sedation Scale)', type: 'radios',
        groups: [
          ['Chọn mức độ tri giác / an thần hiện tại', [
            ['+4: Hung hãn, bạo lực, nguy hiểm cho nhân viên', 4],
            ['+3: Rất kích động (tự rút ống NKQ, catheter)', 3],
            ['+2: Kích động (cử động không mục đích, chống máy thở)', 2],
            ['+1: Bồn chồn, lo âu nhưng không hung hãn', 1],
            ['0: Tỉnh táo và bình tĩnh', 0],
            ['-1: Ngủ gà (mở mắt & giao tiếp mắt > 10 giây khi gọi)', -1],
            ['-2: An thần nhẹ (mở mắt < 10 giây khi gọi)', -2],
            ['-3: An thần vừa (cử động/mở mắt khi gọi nhưng không giao tiếp mắt)', -3],
            ['-4: An thần sâu (chỉ đáp ứng kích thích vật lý)', -4],
            ['-5: Không đánh thức được (không đáp ứng lời nói & kích thích đau)', -5]
          ]]
        ],
        interpret: v => v === 0 ? ['RASS 0 — Tỉnh táo, bình tĩnh (Mục tiêu tối ưu)', 'emerald'] : (v > 0 ? ['RASS +' + v + ' — Kích động, cần tìm nguyên nhân (đau, thiếu oxy, mê sảng)', 'rose'] : (v >= -2 ? ['RASS ' + v + ' — An thần nhẹ (phù hợp mục tiêu thở máy nhẹ)', 'sky'] : ['RASS ' + v + ' — An thần sâu, cân nhắc giảm liều an thần hàng ngày', 'amber']))
      },
      egfr: {
        name: 'eGFR (CKD-EPI 2021)', cat: 'Thận', desc: 'Ước tính độ lọc cầu thận không hiệu chỉnh chủng tộc (NKF-ASN 2021)', type: 'numeric',
        fields: [['scr', 'Creatinin huyết thanh', '1.1'], ['unit', 'Đơn vị (0=mg/dL, 1=µmol/L)', '0'], ['age', 'Tuổi (năm)', '60'], ['sex', 'Giới (0=Nam, 1=Nữ)', '0']],
        compute: f => {
          const raw = parseFloat(f.scr), age = parseFloat(f.age);
          if (isNaN(raw) || raw <= 0 || isNaN(age) || age <= 0) return { display: '—', sub: 'Nhập Creatinin & Tuổi', label: 'Dữ liệu chưa hợp lệ', color: 'sky' };
          const scr = (+f.unit === 1) ? raw / 88.4 : raw;
          const isF = +f.sex === 1, k = isF ? 0.7 : 0.9, a = isF ? -0.241 : -0.302, r = scr / k;
          const v = 142 * Math.pow(Math.min(r, 1), a) * Math.pow(Math.max(r, 1), -1.2) * Math.pow(0.9938, age) * (isF ? 1.012 : 1);
          const b = v < 15 ? ['G5 — Suy thận giai đoạn cuối (<15)', 'rose'] : (v < 30 ? ['G4 — Giảm nặng (15–29)', 'rose'] : (v < 45 ? ['G3b — Giảm TB–nặng (30–44)', 'amber'] : (v < 60 ? ['G3a — Giảm nhẹ–TB (45–59)', 'amber'] : (v < 90 ? ['G2 — Giảm nhẹ (60–89)', 'sky'] : ['G1 — Bình thường hoặc cao (≥90)', 'emerald']))));
          return { display: v.toFixed(1), sub: 'mL/phút/1.73 m²', label: b[0], color: b[1] };
        }
      },
      aki: {
        name: 'AKI theo KDIGO', cat: 'Thận', desc: 'Phân giai đoạn Tổn thương thận cấp (AKI) theo KDIGO 2012', type: 'radios',
        groups: [
          ['Tiêu chuẩn Creatinin huyết thanh', [
            ['Không thỏa tiêu chuẩn AKI (0)', 0],
            ['Giai đoạn 1: Tăng 1.5–1.9× nền hoặc tăng ≥ 26.5 µmol/L (0.3 mg/dL) trong 48h', 1],
            ['Giai đoạn 2: Tăng 2.0–2.9× nền', 2],
            ['Giai đoạn 3: Tăng ≥ 3× nền hoặc ≥ 353.6 µmol/L (4.0 mg/dL) hoặc bắt đầu RRT', 3]
          ]],
          ['Tiêu chuẩn Lượng nước tiểu', [
            ['Bình thường (≥ 0.5 mL/kg/h)', 0],
            ['Giai đoạn 1: < 0.5 mL/kg/h trong 6–12 giờ', 1],
            ['Giai đoạn 2: < 0.5 mL/kg/h trong ≥ 12 giờ', 2],
            ['Giai đoạn 3: < 0.3 mL/kg/h ≥ 24h hoặc vô niệu ≥ 12h', 3]
          ]]
        ],
        customMode: 'max',
        interpret: v => v === 0 ? ['Chưa đủ tiêu chuẩn AKI', 'emerald'] : (v === 1 ? ['AKI Giai đoạn 1 — Tìm nguyên nhân, tránh thuốc độc thận, theo dõi Cre & nước tiểu', 'amber'] : (v === 2 ? ['AKI Giai đoạn 2 — Điều chỉnh liều thuốc theo chức năng thận, cân nhắc hội chẩn Thận', 'rose'] : ['AKI Giai đoạn 3 — Đánh giá chỉ định lọc máu cấp cứu (AEIOU)', 'rose']))
      },
      lundbrowder: {
        name: 'Diện tích bỏng (Lund-Browder)', cat: 'Bỏng', desc: 'Tính % diện tích bỏng (TBSA) và dịch hồi sức Parkland 24 giờ đầu', type: 'numeric',
        fields: [['head', 'Đầu & Cổ (%)', '0'], ['trunk_a', 'Thân trước (%)', '9'], ['trunk_p', 'Thân sau (%)', '0'], ['arms', 'Hai tay (%)', '4.5'], ['legs', 'Hai chân & Mông (%)', '9'], ['genital', 'Sinh dục (%)', '0'], ['weight', 'Cân nặng (kg — tính Parkland)', '60']],
        compute: f => {
          const tbsa = Math.min(100, (+f.head||0) + (+f.trunk_a||0) + (+f.trunk_p||0) + (+f.arms||0) + (+f.legs||0) + (+f.genital||0));
          const w = +f.weight||60;
          const parkland = Math.round(4 * w * tbsa);
          const band = tbsa >= 20 ? [`Bỏng nặng (≥20%) — Dịch Parkland 24h: ${parkland} mL (nửa đầu 8h: ${Math.round(parkland/2)} mL)`, 'rose'] : (tbsa >= 10 ? [`Bỏng trung bình (10–19%) — Parkland tham khảo: ${parkland} mL/24h`, 'amber'] : ['Bỏng diện tích nhỏ (<10% TBSA)', 'emerald']);
          return { display: tbsa.toFixed(1) + '%', sub: 'Tổng diện tích bỏng (TBSA)', label: band[0], color: band[1] };
        }
      },
      gcs: {
        name: 'Glasgow Coma Scale (GCS)', cat: 'Thần kinh', desc: 'Đánh giá mức độ ý thức / hôn mê (3–15 điểm)', type: 'radios',
        groups: [
          ['Mắt (E)', [['4 — Mở mắt tự nhiên', 4], ['3 — Mở mắt khi gọi', 3], ['2 — Mở mắt khi đau', 2], ['1 — Không mở mắt', 1]]],
          ['Lời nói (V)', [['5 — Chính xác, định hướng tốt', 5], ['4 — Lẫn lộn', 4], ['3 — Từ ngữ không phù hợp', 3], ['2 — Âm thanh vô nghĩa', 2], ['1 — Không đáp ứng', 1]]],
          ['Vận động (M)', [['6 — Làm theo y lệnh', 6], ['5 — Định khu đau', 5], ['4 — Co rút chi khi đau', 4], ['3 — Gấp cứng mất vỏ', 3], ['2 — Duỗi cứng mất não', 2], ['1 — Không đáp ứng', 1]]]
        ],
        defaultVal: [4, 5, 6],
        interpret: v => v >= 13 ? ['Nhẹ / Tỉnh táo (13–15đ)', 'emerald'] : (v >= 9 ? ['Rối loạn tri giác trung bình (9–12đ)', 'amber'] : ['Hôn mê / Nặng (≤8đ) — Cân nhắc đặt nội khí quản bảo vệ đường thở', 'rose'])
      },
      nihss: {
        name: 'NIH Stroke Scale (NIHSS)', cat: 'Thần kinh', desc: 'Đánh giá mức độ nặng đột quỵ thiếu máu não cấp (0–42 điểm)', type: 'radios',
        groups: [
          ['1a. Mức độ ý thức', [['0: Tỉnh hoàn toàn', 0], ['1: Ngủ gà', 1], ['2: Lơ mơ', 2], ['3: Hôn mê', 3]]],
          ['1b–1c. Hỏi & Làm theo lệnh', [['0: Đúng cả 2', 0], ['1: Đúng 1', 1], ['2: Không đúng', 2], ['4: Mất cả 2 mục', 4]]],
          ['2–3. Vận nhãn & Thị trường', [['0: Bình thường', 0], ['1–2: Liệt bán phần', 2], ['3–5: Liệt nặng / Mù', 4]]],
          ['4. Liệt mặt', [['0: Bình thường', 0], ['1: Nhẹ', 1], ['2: Bán phần (trung ương)', 2], ['3: Hoàn toàn', 3]]],
          ['5. Vận động tay (nặng nhất)', [['0: Giữ vững 10s', 0], ['1: Trôi nhẹ', 1], ['2: Chống được trọng lực ít', 2], ['3: Không chống trọng lực', 3], ['4: Không cử động', 4]]],
          ['6. Vận động chân (nặng nhất)', [['0: Giữ vững 5s', 0], ['1: Trôi nhẹ', 1], ['2: Chống được trọng lực ít', 2], ['3: Không chống trọng lực', 3], ['4: Không cử động', 4]]],
          ['7–11. Thất điều, Cảm giác, Ngôn ngữ, Khó nói, Lãng quên', [['0: Không có', 0], ['2: Nhẹ', 2], ['4: Trung bình', 4], ['7: Nặng (thất ngôn toàn bộ)', 7]]]
        ],
        interpret: v => v === 0 ? ['Không dấu đột quỵ (0đ)', 'emerald'] : (v <= 4 ? ['Đột quỵ nhẹ (1–4đ)', 'sky'] : (v <= 15 ? ['Đột quỵ trung bình (5–15đ)', 'amber'] : (v <= 20 ? ['Đột quỵ trung bình–nặng (16–20đ)', 'rose'] : ['Đột quỵ rất nặng (≥21đ)', 'rose'])))
      },
      aspects: {
        name: 'ASPECTS', cat: 'Thần kinh', desc: 'Đánh giá tổn thương thiếu máu sớm vùng ĐM não giữa trên CT không cản quang (10 trừ số vùng giảm đậm độ)', type: 'checklist',
        subtractFrom: 10,
        items: [
          ['c', 'Nhân đuôi (C — Caudate)', 1], ['l', 'Nhân bèo (L — Lentiform)', 1], ['ic', 'Bao trong (IC)', 1], ['i', 'Thùy đảo (I — Insula)', 1],
          ['m1', 'M1 — Vỏ não trước vùng ĐM não giữa', 1], ['m2', 'M2 — Vỏ não ngoài thùy đảo', 1], ['m3', 'M3 — Vỏ não sau', 1],
          ['m4', 'M4 — Vỏ não trước trên', 1], ['m5', 'M5 — Vỏ não ngoài trên', 1], ['m6', 'M6 — Vỏ não sau trên', 1]
        ],
        interpret: v => v >= 8 ? ['ASPECTS ' + v + '/10 — Lõi nhồi máu nhỏ, thuận lợi tái tưới máu', 'emerald'] : (v >= 6 ? ['ASPECTS ' + v + '/10 — Đủ ngưỡng chuẩn lấy huyết khối cơ học (≥6)', 'amber'] : ['ASPECTS ' + v + '/10 — Lõi nhồi máu rộng (<6), nguy cơ chuyển dạng xuất huyết cao', 'rose'])
      },
      ich: {
        name: 'ICH Score', cat: 'Thần kinh', desc: 'Tiên lượng tử vong 30 ngày ở xuất huyết nội sọ tự phát (0–6 điểm)', type: 'radios',
        groups: [
          ['Glasgow Coma Scale', [['13–15 (0đ)', 0], ['5–12 (1đ)', 1], ['3–4 (2đ)', 2]]],
          ['Thể tích khối máu tụ (ABC/2)', [['< 30 mL (0đ)', 0], ['≥ 30 mL (1đ)', 1]]],
          ['Xuất huyết não thất (IVH)', [['Không (0đ)', 0], ['Có (1đ)', 1]]],
          ['Vị trí dưới lều (Infratentorial)', [['Không (0đ)', 0], ['Có (1đ)', 1]]],
          ['Tuổi', [['< 80 tuổi (0đ)', 0], ['≥ 80 tuổi (1đ)', 1]]]
        ],
        interpret: v => {
          const mort = ['0%', '13%', '26%', '72%', '97%', '100%', '100%'][Math.min(6, v)];
          return [v + '/6 điểm — Tử vong 30 ngày ước tính: ' + mort, v <= 1 ? 'emerald' : (v === 2 ? 'amber' : 'rose')];
        }
      },
      gbs: {
        name: 'Glasgow-Blatchford Score (GBS)', cat: 'Tiêu hóa', desc: 'Phân tầng nguy cơ xuất huyết tiêu hóa trên cần can thiệp', type: 'radios',
        groups: [
          ['Ure máu (mmol/L)', [['< 6.5 (0đ)', 0], ['6.5–7.9 (2đ)', 2], ['8.0–9.9 (3đ)', 3], ['10.0–24.9 (4đ)', 4], ['≥ 25.0 (6đ)', 6]]],
          ['Hemoglobin (g/dL)', [['Bình thường (Nam ≥13, Nữ ≥12) (0đ)', 0], ['Nam 12–12.9 hoặc Nữ 10–11.9 (1đ)', 1], ['Nam 10–11.9 (3đ)', 3], ['< 10 g/dL (6đ)', 6]]],
          ['Huyết áp tâm thu (mmHg)', [['≥ 110 (0đ)', 0], ['100–109 (1đ)', 1], ['90–99 (2đ)', 2], ['< 90 (3đ)', 3]]],
          ['Mạch & Triệu chứng kèm', [['Không có (0đ)', 0], ['Mạch ≥ 100 hoặc Tiêu phân đen (+1đ)', 1], ['Ngất / Bệnh gan / Suy tim (+2đ)', 2], ['Nhiều dấu hiệu nặng (+4đ)', 4]]]
        ],
        interpret: v => v <= 1 ? ['Nguy cơ rất thấp (0–1đ) — Có thể cân nhắc nội soi ngoại trú', 'emerald'] : (v < 6 ? ['Nguy cơ trung bình (2–5đ) — Nhập viện theo dõi & nội soi', 'amber'] : ['Nguy cơ cao (≥6đ) — Nguy cơ cao cần truyền máu / can thiệp nội soi sớm', 'rose'])
      },
      bisap: {
        name: 'BISAP', cat: 'Tiêu hóa', desc: 'Tiên lượng mức độ nặng & tử vong trong 24 giờ đầu Viêm tụy cấp (0–5 điểm)', type: 'checklist',
        items: [
          ['b', 'B — BUN > 25 mg/dL (Ure > 8.9 mmol/L)', 1],
          ['i', 'I — Rối loạn tri giác (Impaired mental status, GCS < 15)', 1],
          ['s', 'S — Hội chứng đáp ứng viêm toàn thân (SIRS ≥ 2 tiêu chuẩn)', 1],
          ['a', 'A — Tuổi > 60', 1],
          ['p', 'P — Tràn dịch màng phổi trên hình ảnh học', 1]
        ],
        interpret: v => v < 3 ? ['BISAP 0–2đ — Tử vong thấp (<2%), nguy cơ suy cơ quan thấp', 'emerald'] : ['BISAP ≥ 3đ — Nguy cơ cao viêm tụy cấp nặng, suy cơ quan & tử vong (>15%)', 'rose']
      },
      childpugh: {
        name: 'Child-Pugh', cat: 'Gan mật', desc: 'Đánh giá mức độ nặng xơ gan (Class A / B / C)', type: 'radios',
        groups: [
          ['Bilirubin toàn phần (µmol/L)', [['< 34 (1đ)', 1], ['34–50 (2đ)', 2], ['> 50 (3đ)', 3]]],
          ['Albumin huyết thanh (g/L)', [['> 35 (1đ)', 1], ['28–35 (2đ)', 2], ['< 28 (3đ)', 3]]],
          ['INR', [['< 1.7 (1đ)', 1], ['1.7–2.3 (2đ)', 2], ['> 2.3 (3đ)', 3]]],
          ['Báng bụng (Cổ trướng)', [['Không (1đ)', 1], ['Nhẹ / Đáp ứng lợi tiểu (2đ)', 2], ['Vừa–Nhiều / Kháng trị (3đ)', 3]]],
          ['Bệnh não gan', [['Không (1đ)', 1], ['Độ 1–2 (2đ)', 2], ['Độ 3–4 (3đ)', 3]]]
        ],
        defaultVal: [1, 1, 1, 1, 1],
        interpret: v => v <= 6 ? ['Child-Pugh A (5–6đ) — Xơ gan còn bù (sống 1 năm ~100%)', 'emerald'] : (v <= 9 ? ['Child-Pugh B (7–9đ) — Suy giảm chức năng gan đáng kể (sống 1 năm ~80%)', 'amber'] : ['Child-Pugh C (10–15đ) — Xơ gan mất bù nặng (sống 1 năm ~45%)', 'rose'])
      },
      meld3: {
        name: 'MELD 3.0', cat: 'Gan mật', desc: 'Đánh giá tiên lượng tử vong 90 ngày ở bệnh gan giai đoạn cuối (cập nhật có Albumin & Giới tính)', type: 'numeric',
        fields: [['sex', 'Giới tính (0=Nam, 1=Nữ)', '0'], ['bil', 'Bilirubin toàn phần (mg/dL)', '2.5'], ['inr', 'INR', '1.4'], ['cr', 'Creatinin (mg/dL)', '1.3'], ['na', 'Natri máu (mmol/L)', '133'], ['alb', 'Albumin (g/dL)', '3.0']],
        compute: f => {
          const isF = +f.sex === 1 ? 1 : 0;
          const bil = Math.max(1.0, parseFloat(f.bil) || 1.0);
          const inr = Math.max(1.0, parseFloat(f.inr) || 1.0);
          const cr = Math.min(3.0, Math.max(1.0, parseFloat(f.cr) || 1.0));
          const na = Math.min(137, Math.max(125, parseFloat(f.na) || 137));
          const alb = Math.min(3.5, Math.max(1.5, parseFloat(f.alb) || 3.5));
          const raw = 1.33 * isF + 4.56 * Math.log(bil) + 0.82 * (137 - na) - 0.24 * (137 - na) * Math.log(bil) + 9.09 * Math.log(inr) + 11.14 * Math.log(cr) + 1.85 * (3.5 - alb) - 1.83 * (3.5 - alb) * Math.log(cr) + 6;
          const score = Math.min(40, Math.max(6, Math.round(raw)));
          const band = score < 10 ? ['Nguy cơ thấp (6–9đ, tử vong 90 ngày ~1.9%)', 'emerald'] : (score < 20 ? ['Nguy cơ trung bình (10–19đ, tử vong ~6%)', 'amber'] : (score < 30 ? ['Nguy cơ cao (20–29đ, tử vong ~19.6%)', 'rose'] : ['Nguy cơ rất cao (≥30đ, tử vong >50%)', 'rose']));
          return { display: score + ' điểm', sub: 'MELD 3.0 (giới hạn 6–40)', label: band[0], color: band[1] };
        }
      },
      padua: {
        name: 'Padua Prediction Score', cat: 'Huyết khối tĩnh mạch', desc: 'Đánh giá nguy cơ thuyên tắc huyết khối tĩnh mạch (VTE) ở bệnh nhân Nội khoa nhập viện', type: 'checklist',
        items: [
          ['ca', 'Ung thư đang tiến triển', 3], ['vte', 'Tiền sử VTE', 3], ['immob', 'Giảm vận động ≥ 3 ngày', 3], ['thrombo', 'Bệnh lý tăng đông đã biết', 3],
          ['trauma', 'Chấn thương hoặc phẫu thuật trong vòng 1 tháng', 2], ['age', 'Tuổi ≥ 70', 1], ['hf', 'Suy tim và/hoặc suy hô hấp', 1],
          ['mi', 'NMCT cấp hoặc đột quỵ thiếu máu não', 1], ['inf', 'Nhiễm trùng cấp và/hoặc bệnh lý khớp', 1], ['bmi', 'Béo phì (BMI ≥ 30)', 1], ['horm', 'Đang điều trị nội tiết tố', 1]
        ],
        interpret: v => v < 4 ? ['Nguy cơ VTE thấp (<4đ) — Không cần dự phòng thuốc thường quy', 'emerald'] : ['Nguy cơ VTE cao (≥4đ) — Khuyến cáo dự phòng huyết khối bằng thuốc (nếu không chống chỉ định)', 'rose']
      },
      improve_vte: {
        name: 'IMPROVE VTE Risk Score', cat: 'Huyết khối tĩnh mạch', desc: 'Đánh giá nguy cơ VTE ở bệnh nhân nội khoa cấp tính nhập viện', type: 'checklist',
        items: [
          ['vte', 'Tiền sử VTE', 3], ['thrombo', 'Tăng đông đã biết', 2], ['para', 'Liệt chi dưới hiện tại', 2],
          ['ca', 'Ung thư hiện tại', 2], ['immob', 'Bất động ≥ 7 ngày', 1], ['icu', 'Nằm ICU / CCU', 1], ['age', 'Tuổi > 60', 1]
        ],
        interpret: v => v <= 1 ? ['Nguy cơ thấp (0–1đ)', 'emerald'] : (v <= 3 ? ['Nguy cơ trung bình (2–3đ) — Cân nhắc dự phòng VTE', 'amber'] : ['Nguy cơ cao (≥4đ) — Chỉ định dự phòng VTE', 'rose'])
      },
      improve_bleed: {
        name: 'IMPROVE Bleeding Risk Score', cat: 'Huyết khối tĩnh mạch', desc: 'Đánh giá nguy cơ chảy máu ở bệnh nhân nội khoa trước khi dự phòng VTE bằng thuốc', type: 'checklist',
        items: [
          ['ulcer', 'Loét dạ dày tá tràng đang tiến triển', 4.5], ['bleed3m', 'Chảy máu trong vòng 3 tháng trước', 4], ['plt', 'Tiểu cầu < 50 G/L', 4],
          ['age85', 'Tuổi ≥ 85', 3.5], ['liver', 'Suy gan (INR > 1.5)', 2.5], ['egfr30', 'Suy thận nặng (eGFR < 30)', 2.5],
          ['icu', 'Nằm ICU / CCU', 2.5], ['cvc', 'Đặt catheter tĩnh mạch trung tâm', 2], ['rheum', 'Bệnh lý thấp khớp', 2], ['ca', 'Ung thư đang hoạt động', 2], ['male', 'Giới Nam', 1]
        ],
        interpret: v => v < 7 ? ['Nguy cơ chảy máu thấp (<7đ) — An toàn để dự phòng huyết khối bằng thuốc', 'emerald'] : ['Nguy cơ chảy máu cao (≥7đ) — Ưu tiên dự phòng cơ học thay vì thuốc kháng đông', 'rose']
      },
      wells_pe: {
        name: 'Wells Score (PE)', cat: 'Huyết khối tĩnh mạch', desc: 'Đánh giá xác suất lâm sàng Thuyên tắc phổi (PE)', type: 'checklist',
        items: [
          ['dvt', 'Dấu hiệu & triệu chứng lâm sàng của DVT', 3], ['alt', 'PE là chẩn đoán khả dĩ nhất (hoặc tương đương)', 3],
          ['hr', 'Nhịp tim > 100 lần/phút', 1.5], ['immob', 'Bất động ≥ 3 ngày hoặc phẫu thuật trong 4 tuần', 1.5],
          ['prev', 'Tiền sử DVT / PE đã chẩn đoán', 1.5], ['hemo', 'Ho ra máu', 1], ['ca', 'Ung thư đang điều trị (hoặc trong 6 tháng)', 1]
        ],
        interpret: v => v <= 4 ? ['Ít khả năng PE (≤4đ) — Làm D-dimer để loại trừ', 'emerald'] : ['Nhiều khả năng PE (>4đ) — Chỉ định chụp CT mạch máu phổi (CTPA)', 'rose']
      },
      wells_dvt: {
        name: 'Wells Score (DVT)', cat: 'Huyết khối tĩnh mạch', desc: 'Đánh giá xác suất lâm sàng Huyết khối tĩnh mạch sâu chi dưới (DVT)', type: 'checklist',
        items: [
          ['ca', 'Ung thư đang hoạt động', 1], ['para', 'Liệt / Bất động chi dưới gần đây', 1], ['bed', 'Nằm giường > 3 ngày hoặc đại phẫu trong 12 tuần', 1],
          ['tend', 'Ấn đau dọc hệ tĩnh mạch sâu', 1], ['swol', 'Sưng toàn bộ chi dưới', 1], ['calf', 'Chu vi bắp chân lớn hơn bên lành > 3 cm', 1],
          ['pit', 'Phù ấn lõm ưu thế chân bệnh', 1], ['coll', 'Tĩnh mạch nông bàng hệ', 1], ['prev', 'Tiền sử DVT đã xác nhận', 1], ['alt', 'Chẩn đoán khác có khả năng tương đương hoặc hơn (-2đ)', -2]
        ],
        interpret: v => v < 2 ? ['Ít khả năng DVT (<2đ) — Làm D-dimer trước', 'emerald'] : ['Nhiều khả năng DVT (≥2đ) — Siêu âm Doppler tĩnh mạch chi dưới', 'rose']
      },
      geneva: {
        name: 'Revised Geneva Score', cat: 'Huyết khối tĩnh mạch', desc: 'Đánh giá xác suất lâm sàng Thuyên tắc phổi (PE) hoàn toàn khách quan', type: 'checklist',
        items: [
          ['age', 'Tuổi > 65', 1], ['prev', 'Tiền sử DVT hoặc PE', 3], ['surg', 'Phẫu thuật hoặc gãy xương trong 1 tháng', 2],
          ['ca', 'Ung thư đang hoạt động', 2], ['pain', 'Đau chi dưới một bên', 3], ['hemo', 'Ho ra máu', 2],
          ['hr75', 'Nhịp tim 75–94 lần/phút', 3], ['hr95', 'Nhịp tim ≥ 95 lần/phút (thay cho mục trên)', 5], ['palp', 'Ấn đau dọc tĩnh mạch sâu & phù 1 bên chân', 4]
        ],
        interpret: v => v <= 3 ? ['Xác suất thấp (0–3đ)', 'emerald'] : (v <= 10 ? ['Xác suất trung bình (4–10đ)', 'amber'] : ['Xác suất cao (≥11đ) — Chụp CTPA', 'rose'])
      },
      bsa: {
        name: 'Diện tích da (BSA)', cat: 'Chỉ số cơ thể', desc: 'Tính diện tích da cơ thể theo công thức Mosteller và Du Bois', type: 'numeric',
        fields: [['w', 'Cân nặng (kg)', '60'], ['h', 'Chiều cao (cm)', '165']],
        compute: f => {
          const w = parseFloat(f.w), h = parseFloat(f.h);
          if (isNaN(w) || w <= 0 || isNaN(h) || h <= 0) return { display: '—', sub: 'Nhập cân nặng & chiều cao', label: 'Chưa hợp lệ', color: 'sky' };
          const mosteller = Math.sqrt((h * w) / 3600);
          const dubois = 0.007184 * Math.pow(h, 0.725) * Math.pow(w, 0.425);
          return { display: mosteller.toFixed(2) + ' m²', sub: 'Công thức Mosteller', label: `Du Bois: ${dubois.toFixed(2)} m² (dùng tính liều hóa trị & chỉ số tim)`, color: 'sky' };
        }
      },
      ibw: {
        name: 'Cân nặng lý tưởng (IBW)', cat: 'Chỉ số cơ thể', desc: 'Công thức Devine (tính thể tích khí lưu thông Vt 6–8 mL/kg & chỉnh liều thuốc)', type: 'numeric',
        fields: [['sex', 'Giới (0=Nam, 1=Nữ)', '0'], ['h', 'Chiều cao (cm)', '168'], ['actual', 'Cân nặng thực tế (kg — tính AdjBW)', '75']],
        compute: f => {
          const h = parseFloat(f.h), act = parseFloat(f.actual) || 0, isF = +f.sex === 1;
          if (isNaN(h) || h < 120) return { display: '—', sub: 'Nhập chiều cao (cm)', label: 'Chưa hợp lệ', color: 'sky' };
          const inchesOver5ft = (h / 2.54) - 60;
          const ibw = (isF ? 45.5 : 50) + 2.3 * inchesOver5ft;
          const adj = act > ibw ? (ibw + 0.4 * (act - ibw)) : ibw;
          return { display: ibw.toFixed(1) + ' kg', sub: 'Devine IBW', label: `AdjBW: ${adj.toFixed(1)} kg • Vt (6 mL/kg): ${Math.round(ibw * 6)} mL`, color: 'emerald' };
        }
      },
      bmi: {
        name: 'BMI (Châu Á / WHO)', cat: 'Chỉ số cơ thể', desc: 'Chỉ số khối cơ thể phân loại theo IDI & WPRO Châu Á và WHO', type: 'numeric',
        fields: [['w', 'Cân nặng (kg)', '62'], ['h', 'Chiều cao (cm)', '168']],
        compute: f => {
          const w = parseFloat(f.w), h = parseFloat(f.h);
          if (isNaN(w) || w <= 0 || isNaN(h) || h <= 0) return { display: '—', sub: 'kg/m²', label: 'Chưa hợp lệ', color: 'sky' };
          const v = w / Math.pow(h / 100, 2);
          const asia = v < 18.5 ? ['Thiếu cân (<18.5)', 'sky'] : (v < 23 ? ['Bình thường (18.5–22.9)', 'emerald'] : (v < 25 ? ['Thừa cân (23–24.9)', 'amber'] : ['Béo phì Châu Á (≥25)', 'rose']));
          const who = v < 18.5 ? 'Thiếu cân' : (v < 25 ? 'Bình thường' : (v < 30 ? 'Thừa cân' : 'Béo phì'));
          return { display: v.toFixed(1), sub: 'kg/m²', label: `Châu Á: ${asia[0]} • WHO: ${who}`, color: asia[1] };
        }
      },
      apgar: {
        name: 'Apgar', cat: 'Sơ sinh', desc: 'Đánh giá sức khỏe trẻ sơ sinh tại 1 phút và 5 phút sau sinh (0–10 điểm)', type: 'radios',
        groups: [
          ['A — Màu da', [['0: Tím tái / Trắng bệch', 0], ['1: Thân hồng, đầu chi tím', 1], ['2: Hồng toàn thân', 2]]],
          ['P — Nhịp tim', [['0: Không có', 0], ['1: < 100 l/p', 1], ['2: ≥ 100 l/p', 2]]],
          ['G — Phản xạ', [['0: Không đáp ứng', 0], ['1: Nhăn mặt nhẹ', 1], ['2: Khóc to, ho/hắt hơi', 2]]],
          ['A — Trương lực cơ', [['0: Mềm nhũn', 0], ['1: Gấp chi nhẹ', 1], ['2: Cử động tích cực', 2]]],
          ['R — Hô hấp', [['0: Không thở', 0], ['1: Thở chậm không đều', 1], ['2: Thở đều, khóc to', 2]]]
        ],
        defaultVal: [2, 2, 2, 2, 2],
        interpret: v => v >= 7 ? ['Bình thường (7–10đ)', 'emerald'] : (v >= 4 ? ['Ngạt trung bình (4–6đ) — Hỗ trợ hô hấp', 'amber'] : ['Ngạt nặng (0–3đ) — Hồi sức sơ sinh tích cực ngay', 'rose'])
      }
    };

    function getScoreState(id) {
      const def = SCORES[id];
      if (!scoreValues[id]) {
        if (def.type === 'checklist') scoreValues[id] = {};
        else if (def.type === 'radios') scoreValues[id] = def.defaultVal ? def.defaultVal.slice() : def.groups.map(g => g[1][0][1]);
        else if (def.type === 'numeric') { scoreValues[id] = {}; def.fields.forEach(([k, , d]) => scoreValues[id][k] = d); }
      }
      return scoreValues[id];
    }

    function selectScore(id) {
      if (!SCORES[id]) return;
      currentScoreTab = id;
      mobileScoresListOpen = false;
      scoreUsage[id] = (scoreUsage[id] || 0) + 1;
      try { localStorage.setItem('htba_score_usage_v1', JSON.stringify(scoreUsage)); } catch (e) {}
      renderApp();
    }

    function resetCurrentScore() {
      delete scoreValues[currentScoreTab];
      renderApp();
      showToast('Đã đặt lại ' + SCORES[currentScoreTab].name);
    }

    function toggleScoreCheck(id, key) {
      const st = getScoreState(id);
      st[key] = !st[key];
      renderApp();
    }

    function setScoreRadio(id, grpIdx, val) {
      const st = getScoreState(id);
      st[grpIdx] = val;
      renderApp();
    }

    function setScoreNum(id, key, val) {
      const st = getScoreState(id);
      st[key] = val;
      renderApp();
    }

    function computeScoreOutput(id) {
      const def = SCORES[id], st = getScoreState(id);
      if (def.type === 'numeric') return def.compute(st);
      if (def.type === 'checklist') {
        let sum = 0;
        def.items.forEach(([k, , pts]) => { if (st[k]) sum += pts; });
        const total = def.subtractFrom != null ? (def.subtractFrom - sum) : sum;
        const [label, color] = def.interpret(total);
        return { display: total + ' điểm', sub: def.subtractFrom != null ? `${total}/${def.subtractFrom}` : 'Tổng điểm', label, color };
      }
      // radios
      const arr = Array.isArray(st) ? st : [];
      const total = def.customMode === 'max' ? Math.max(...arr, 0) : arr.reduce((a, b) => a + (+b || 0), 0);
      const [label, color] = def.interpret(total);
      return { display: def.customMode === 'max' ? ('Giai đoạn ' + total) : (total + ' điểm'), sub: def.name, label, color };
    }

    function scoreColorClass(c) {
      if (c === 'emerald') return 'border-emerald-200 bg-emerald-50 text-emerald-800';
      if (c === 'amber') return 'border-amber-200 bg-amber-50 text-amber-800';
      if (c === 'rose') return 'border-rose-200 bg-rose-50 text-rose-800';
      return 'border-sky-200 bg-sky-50 text-sky-800';
    }

    function handleScoreSearchEnter(e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const q = removeAccents(scoreSearchQuery.trim());
      if (!q) return;
      const match = Object.entries(SCORES).find(([k, v]) => removeAccents(v.name + ' ' + v.cat + ' ' + v.desc).includes(q));
      if (match) selectScore(match[0]);
    }

    function copyCurrentScoreResult() {
      const def = SCORES[currentScoreTab];
      const out = computeScoreOutput(currentScoreTab);
      copyText(`${def.name}: ${out.display} — ${out.label}`, 'Đã copy kết quả ' + def.name);
    }

    function renderScoresView() {
      if (!SCORES[currentScoreTab]) currentScoreTab = 'egfr';
      const q = removeAccents(scoreSearchQuery.trim());
      const frequentIds = Object.entries(scoreUsage).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]).filter(id => SCORES[id]);
      const def = SCORES[currentScoreTab];
      const st = getScoreState(currentScoreTab);
      const out = computeScoreOutput(currentScoreTab);

      let formHtml = '';
      if (def.type === 'checklist') {
        formHtml = `<div class="space-y-2">${def.items.map(([k, lbl, pts]) => `
          <label class="flex cursor-pointer items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition ${st[k]?'border-sky-400 bg-sky-50/70 font-semibold text-sky-950':'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}">
            <span class="flex items-start gap-2.5">
              <input type="checkbox" ${st[k]?'checked':''} onchange="toggleScoreCheck('${currentScoreTab}', '${k}')" class="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-600" />
              <span>${escapeHtml(lbl)}</span>
            </span>
            <span class="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">${def.subtractFrom != null ? '-1' : (pts > 0 ? '+' + pts : pts)}đ</span>
          </label>
        `).join('')}</div>`;
      } else if (def.type === 'radios') {
        formHtml = `<div class="space-y-4">${def.groups.map(([gLabel, opts], gIdx) => `
          <div>
            <div class="mb-1.5 text-xs font-bold text-slate-800">${escapeHtml(gLabel)}</div>
            <div class="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              ${opts.map(([oLabel, oVal]) => `
                <button type="button" onclick="setScoreRadio('${currentScoreTab}', ${gIdx}, ${oVal})" class="rounded-xl border px-3 py-2 text-left text-xs transition ${st[gIdx]===oVal?'border-sky-500 bg-sky-50 font-bold text-sky-900':'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}">${escapeHtml(oLabel)}</button>
              `).join('')}
            </div>
          </div>
        `).join('')}</div>`;
      } else {
        formHtml = `<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">${def.fields.map(([k, lbl]) => `
          <div>
            <label class="mb-1 block text-xs font-bold text-slate-700">${escapeHtml(lbl)}</label>
            <input type="number" step="any" value="${escapeHtml(st[k] || '')}" oninput="setScoreNum('${currentScoreTab}', '${k}', this.value)" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-sky-400 focus:outline-none" />
          </div>
        `).join('')}</div>`;
      }

      return `
        <div class="flex flex-col gap-5 lg:flex-row">
          <!-- Mobile/iPad Portrait Compact Score Picker Bar -->
          <div class="flex items-center justify-between gap-2 rounded-2xl border border-sky-200 bg-white p-3 shadow-xs lg:hidden">
            <div class="min-w-0">
              <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Đang mở thang điểm</div>
              <div class="truncate text-sm font-extrabold text-sky-900">${escapeHtml(def.name)}</div>
            </div>
            <button type="button" onclick="mobileScoresListOpen=!mobileScoresListOpen; renderApp();" class="shrink-0 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-bold text-white">
              ${mobileScoresListOpen ? 'Ẩn danh sách ▴' : 'Đổi thang (37) ▾'}
            </button>
          </div>

          <!-- Left Specialty Score Directory -->
          <aside class="${mobileScoresListOpen ? 'block' : 'hidden'} w-full shrink-0 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs lg:block lg:w-[290px] lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <div class="sticky top-0 z-10 -mx-3.5 -mt-3.5 border-b border-slate-100 bg-white p-3.5 pb-2.5">
              <div class="relative">
                <i data-lucide="search" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"></i>
                <input type="text" value="${escapeHtml(scoreSearchQuery)}" oninput="scoreSearchQuery=this.value; renderApp();" onkeydown="handleScoreSearchEnter(event)" placeholder="Tìm thang điểm (VD: chadsvasc, news2...)" class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-sky-400 focus:bg-white focus:outline-none" />
              </div>
              <div class="mt-1.5 text-[10px] text-slate-400">Gõ để tìm, Enter để mở thang gần đúng nhất</div>
            </div>

            <div class="mt-3 space-y-4">
              ${!q && frequentIds.length > 0 ? `
                <div>
                  <div class="mb-1.5 flex items-center gap-1 px-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-600">⭐ THƯỜNG DÙNG</div>
                  <div class="space-y-0.5">
                    ${frequentIds.map(id => `
                      <button type="button" onclick="selectScore('${id}')" class="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition ${currentScoreTab===id?'bg-sky-50 text-sky-700':'text-slate-700 hover:bg-slate-50'}">
                        <span class="truncate">• ${escapeHtml(SCORES[id].name)}</span>
                        <span class="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">×${scoreUsage[id] || 1}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              ${SCORE_GROUPS.map(grp => {
                const visible = grp.items.filter(id => !q || removeAccents(SCORES[id].name + ' ' + grp.id + ' ' + SCORES[id].desc).includes(q));
                if (!visible.length) return '';
                return `
                  <div class="border-t border-slate-100 pt-2.5 first:border-t-0 first:pt-0">
                    <div class="mb-1 px-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">${escapeHtml(grp.id)}</div>
                    <div class="space-y-0.5">
                      ${visible.map(id => `
                        <button type="button" onclick="selectScore('${id}')" class="flex w-full items-center rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition ${currentScoreTab===id?'bg-sky-50 text-sky-700':'text-slate-700 hover:bg-slate-50'}">
                          <span class="truncate">• ${escapeHtml(SCORES[id].name)}</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </aside>

          <!-- Right Calculator Workspace -->
          <div class="min-w-0 flex-1 space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div>
                <span class="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700">${escapeHtml(def.cat)}</span>
                <h1 class="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl">${escapeHtml(def.name)}</h1>
                <p class="mt-0.5 text-xs text-slate-500">${escapeHtml(def.desc)}</p>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" onclick="resetCurrentScore()" class="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">Đặt lại</button>
                <button type="button" onclick="copyCurrentScoreResult()" class="rounded-xl bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700">Copy kết quả</button>
              </div>
            </div>

            <div class="grid grid-cols-1 gap-5 xl:grid-cols-12">
              <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs xl:col-span-8">
                ${formHtml}
              </div>
              <div class="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs xl:col-span-4 xl:self-start xl:sticky xl:top-20">
                <div class="text-xs font-bold uppercase tracking-wider text-slate-400">Kết quả ${escapeHtml(def.name)}</div>
                <div class="mt-2 text-4xl font-extrabold tracking-tight text-sky-700">${escapeHtml(out.display)}</div>
                <div class="mt-1 text-xs font-medium text-slate-500">${escapeHtml(out.sub)}</div>
                <div class="mt-4 rounded-xl border px-3.5 py-3 text-xs font-semibold leading-relaxed ${scoreColorClass(out.color)}">${escapeHtml(out.label)}</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderLibraryView() {
      const tabs = [['labs','CLS chuẩn'],['icd10','ICD-10 thường gặp'],['flashcards','Góc ôn tập ('+state.flashcards.length+')']];
      let content = '';
      if (currentLibraryTab === 'labs') {
        const q = removeAccents(labSearchQuery.trim());
        const rows = LAB_REFERENCES.filter(r => !q || removeAccents(r.name + ' ' + r.cat).includes(q));
        content = `<div class="space-y-3"><input type="text" value="${escapeHtml(labSearchQuery)}" oninput="labSearchQuery=this.value;renderApp();" placeholder="Tìm chỉ số xét nghiệm..." class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm" /><div class="overflow-hidden rounded-2xl border border-slate-200 bg-white"><table class="w-full text-left text-xs sm:text-sm"><thead class="bg-slate-50 text-xs uppercase text-slate-500"><tr><th class="px-4 py-2.5">Nhóm</th><th class="px-4 py-2.5">Chỉ số</th><th class="px-4 py-2.5">Tham chiếu</th><th class="px-4 py-2.5">Đơn vị</th></tr></thead><tbody class="divide-y divide-slate-100">${rows.map(r=>`<tr><td class="px-4 py-2.5">${r.cat}</td><td class="px-4 py-2.5 font-semibold">${r.name}</td><td class="px-4 py-2.5 text-sky-700 font-medium">${r.range}</td><td class="px-4 py-2.5 text-slate-500">${r.unit}</td></tr>`).join('')}</tbody></table></div></div>`;
      } else if (currentLibraryTab === 'icd10') {
        const q = removeAccents(icdSearchQuery.trim());
        const rows = ICD10_LIST.filter(i => !q || removeAccents(i.code + ' ' + i.name + ' ' + i.group).includes(q));
        content = `<div class="space-y-3"><input type="text" value="${escapeHtml(icdSearchQuery)}" oninput="icdSearchQuery=this.value;renderApp();" placeholder="Tìm mã ICD-10..." class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm" /><div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">${rows.map(i=>`<div class="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3.5"><div><span class="rounded bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-800">${i.code}</span><div class="mt-1 text-sm font-semibold">${i.name}</div></div><button type="button" onclick="copyText('${i.code} - ${i.name}','Đã copy ${i.code}')" class="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold">Copy</button></div>`).join('')}</div></div>`;
      } else {
        content = `<div class="grid grid-cols-1 gap-4 md:grid-cols-2">${state.flashcards.map(fc=>`<article class="rounded-2xl border border-slate-200 bg-white p-5"><span class="rounded bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700">${escapeHtml(fc.topic)}</span><h3 class="mt-2 text-sm font-bold">${escapeHtml(fc.front)}</h3><p class="mt-2 whitespace-pre-line rounded-xl bg-slate-50 p-3 text-xs text-slate-700">${escapeHtml(fc.back)}</p></article>`).join('')}</div>`;
      }
      return `<div class="space-y-5"><h1 class="text-xl font-bold text-slate-900">Thư viện tra cứu &amp; Ôn tập</h1><div class="flex flex-wrap gap-2">${tabs.map(([id,l])=>`<button type="button" onclick="currentLibraryTab='${id}';renderApp();" class="rounded-xl px-4 py-2 text-xs font-semibold ${currentLibraryTab===id?'bg-sky-600 text-white':'border border-slate-200 bg-white text-slate-700'}">${l}</button>`).join('')}</div>${content}</div>`;
    }

    // ==================== SHARED ACTIONS & MODALS ====================
    function togglePinCase(id) { const c = getRecordById(id); if (!c) return; c.pinned = !c.pinned; saveState(); renderApp(); showToast(c.pinned ? 'Đã ghim lên Trang chính' : 'Đã bỏ ghim'); }
    function toggleSchedule(id) { const s = state.schedule.find(x => x.id === id); if (!s) return; s.done = !s.done; saveState(); renderApp(); }
    function deleteSchedule(id) { state.schedule = state.schedule.filter(x => x.id !== id); saveState(); renderApp(); }
    function addScheduleItem(e) { e.preventDefault(); const inp = document.getElementById('newScheduleInput'); const v = inp ? inp.value.trim() : ''; if (!v) return; state.schedule.push({ id: 'sch_' + Date.now(), text: v, done: false }); saveState(); renderApp(); showToast('Đã thêm lịch'); }
    function toggleFlashcardAnswer() { flashcardRevealed = !flashcardRevealed; renderApp(); }
    function stepFlashcard(d) { const len = state.flashcards.length || 1; flashcardIndex = (flashcardIndex + d + len) % len; flashcardRevealed = false; renderApp(); }

    function copyCaseById(id) {
      const c = getRecordById(id); if (!c) return;
      const clsTxt = (c.paraclinicalItems || []).map(x => `- ${x.title}: ${x.conclusion}`).join('\n');
      const txt = `BỆNH ÁN ${SUBTYPE_META[c.templateSubtype].label.toUpperCase()} — ${maskName(c.patient)}\nLý do VV: ${stripHtml(c.chief)}\nChẩn đoán: ${stripHtml(c.diagnosis)}\nTóm tắt: ${stripHtml(c.summary)}\nCLS đã có:\n${clsTxt}\nĐiều trị: ${stripHtml(c.treatment)}`;
      copyText(txt, 'Đã copy tóm tắt bệnh án');
    }

    function copyText(text, msg) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
      else fallbackCopy(text, msg);
    }
    function fallbackCopy(text, msg) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast(msg); } catch (e) {} document.body.removeChild(ta);
    }

    function openNoteModal(id) {
      closeMobileDrawer();
      const m = document.getElementById('noteModal'), item = id ? state.notes.find(n => n.id === id) : null;
      document.getElementById('noteModalTitle').textContent = item ? 'Chỉnh sửa ghi chú' : 'Ghi chú lâm sàng mới';
      document.getElementById('noteId').value = item ? item.id : '';
      document.getElementById('noteTitle').value = item ? item.title : '';
      document.getElementById('noteTag').value = item ? item.tag : state.rotation.name;
      document.getElementById('noteContent').value = item ? item.content : '';
      document.getElementById('noteDeleteBtn').classList.toggle('hidden', !item);
      document.getElementById('noteDeleteBtn').classList.toggle('inline-flex', !!item);
      m.classList.remove('hidden'); m.classList.add('flex'); refreshIcons();
    }
    function closeNoteModal() { const m = document.getElementById('noteModal'); m.classList.add('hidden'); m.classList.remove('flex'); }
    function saveNoteForm(e) {
      e.preventDefault();
      const id = document.getElementById('noteId').value;
      const d = { id: id || ('note_' + Date.now()), title: document.getElementById('noteTitle').value.trim(), tag: document.getElementById('noteTag').value.trim(), content: document.getElementById('noteContent').value.trim(), updatedAt: 'Vừa xong' };
      if (id) { const i = state.notes.findIndex(n => n.id === id); if (i >= 0) state.notes[i] = d; } else state.notes.unshift(d);
      saveState(); closeNoteModal(); renderApp(); showToast('Đã lưu ghi chú');
    }
    function requestDeleteNote() {
      const id = document.getElementById('noteId').value; if (!id) return;
      openConfirmModal('Xóa ghi chú?', 'Ghi chú sẽ bị xóa vĩnh viễn.', () => { state.notes = state.notes.filter(n => n.id !== id); saveState(); closeNoteModal(); renderApp(); showToast('Đã xóa ghi chú'); });
    }

    function openRotationModal() {
      document.getElementById('rotName').value = state.rotation.name;
      document.getElementById('rotShort').value = state.rotation.short;
      document.getElementById('rotWeek').value = state.rotation.week;
      document.getElementById('rotTotal').value = state.rotation.totalWeeks;
      const m = document.getElementById('rotationModal'); m.classList.remove('hidden'); m.classList.add('flex');
    }
    function closeRotationModal() { const m = document.getElementById('rotationModal'); m.classList.add('hidden'); m.classList.remove('flex'); }
    function saveRotationForm(e) {
      e.preventDefault();
      state.rotation = { name: document.getElementById('rotName').value.trim() || 'Nội Tổng Quát', short: document.getElementById('rotShort').value.trim() || 'Nội', week: Math.max(1, parseInt(document.getElementById('rotWeek').value, 10) || 1), totalWeeks: Math.max(1, parseInt(document.getElementById('rotTotal').value, 10) || 4) };
      saveState(); closeRotationModal(); renderApp(); showToast('Đã cập nhật đợt thực tập');
    }

    function openBackupModal() { closeMobileDrawer(); const m = document.getElementById('backupModal'); m.classList.remove('hidden'); m.classList.add('flex'); refreshIcons(); }
    function closeBackupModal() { const m = document.getElementById('backupModal'); m.classList.add('hidden'); m.classList.remove('flex'); }
    function exportBackupJson() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'he_thong_benh_an_backup_' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url); showToast('Đã tải file sao lưu JSON');
    }
    function importBackupJson(e) {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const p = JSON.parse(r.result); if (!p || !Array.isArray(p.cases)) throw new Error('bad');
          state = { rotation: p.rotation || DEFAULT_STATE.rotation, folders: Array.isArray(p.folders) ? p.folders : cloneDefault().folders, cases: p.cases.map(migrateCaseRecord), notes: p.notes || [], schedule: p.schedule || [], flashcards: p.flashcards && p.flashcards.length ? p.flashcards : cloneDefault().flashcards };
          saveState(); closeBackupModal(); renderApp(); showToast('Đã khôi phục dữ liệu');
        } catch (err) { showToast('File JSON không đúng định dạng HỆ THỐNG BỆNH ÁN'); }
      };
      r.readAsText(f); e.target.value = '';
    }
    function requestResetSampleData() {
      openConfirmModal('Khôi phục dữ liệu mẫu?', 'Toàn bộ dữ liệu hiện tại sẽ trở về bộ mẫu ban đầu.', () => {
        state = cloneDefault(); activeRailTarget = { type: 'specialty', value: mapRotationToSpecialty(state.rotation) }; selectedCaseIds.clear(); saveState(); closeBackupModal(); navigate('dashboard'); showToast('Đã khôi phục dữ liệu mẫu');
      });
    }

    function openConfirmModal(t, msg, cb) {
      document.getElementById('confirmTitle').textContent = t; document.getElementById('confirmMessage').textContent = msg; pendingConfirmAction = cb;
      const m = document.getElementById('confirmModal'); m.classList.remove('hidden'); m.classList.add('flex');
    }
    function closeConfirmModal() { pendingConfirmAction = null; const m = document.getElementById('confirmModal'); m.classList.add('hidden'); m.classList.remove('flex'); }
    document.getElementById('confirmOkBtn').addEventListener('click', () => { const fn = pendingConfirmAction; closeConfirmModal(); if (typeof fn === 'function') fn(); });

    function openSearchModal() {
      const m = document.getElementById('searchModal'), inp = document.getElementById('globalSearchInput');
      m.classList.remove('hidden'); m.classList.add('flex'); if (inp) { inp.value = ''; setTimeout(() => inp.focus(), 20); } renderSearchResults();
    }
    function closeSearchModal() { const m = document.getElementById('searchModal'); m.classList.add('hidden'); m.classList.remove('flex'); }
    function renderSearchResults() {
      const q = removeAccents((document.getElementById('globalSearchInput').value || '').trim()), box = document.getElementById('globalSearchResults'), res = [];
      getActiveCases().forEach(c => {
        if (!q || removeAccents([c.patient, stripHtml(c.diagnosis), c.specialty, c.hospitalName, ...(c.subSpecialtyTags || [])].join(' ')).includes(q)) {
          res.push({ type: SUBTYPE_META[c.templateSubtype].label, title: c.patient, sub: [stripHtml(c.diagnosis), c.hospitalName ? '🏥 ' + c.hospitalName : ''].filter(Boolean).join(' • '), action: `closeSearchModal(); openRecordPage('${c.id}', 'read');` });
        }
      });
      state.notes.forEach(n => { if (!q || removeAccents(n.title + ' ' + n.tag + ' ' + n.content).includes(q)) res.push({ type: 'Ghi chú', title: n.title, sub: n.tag, action: `closeSearchModal(); openNoteModal('${n.id}');` }); });
      Object.entries(SCORES).forEach(([id, sc]) => { if (!q || removeAccents(sc.name + ' ' + sc.cat + ' ' + sc.desc).includes(q)) res.push({ type: 'Thang điểm', title: sc.name, sub: sc.cat, action: `closeSearchModal(); selectScore('${id}'); navigate('scores', '${id}');` }); });
      if (q) ICD10_LIST.forEach(i => { if (removeAccents(i.code + ' ' + i.name).includes(q)) res.push({ type: 'ICD-10', title: i.code + ' — ' + i.name, sub: i.group, action: `closeSearchModal(); icdSearchQuery='${escapeHtml(i.code)}'; navigate('library', 'icd10');` }); });
      box.innerHTML = res.length ? res.slice(0, 12).map(r => `<button type="button" onclick="${r.action}" class="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-sky-50"><div class="min-w-0"><div class="truncate text-sm font-semibold text-slate-900">${escapeHtml(r.title)}</div><div class="truncate text-xs text-slate-500">${escapeHtml(r.sub)}</div></div><span class="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">${escapeHtml(r.type)}</span></button>`).join('') : `<div class="p-6 text-center text-xs text-slate-400">Không tìm thấy kết quả.</div>`;
    }

    // Clipboard Paste for CLS Builder Images (Ctrl + V)
    document.addEventListener('paste', e => {
      const m = document.getElementById('clsBuilderModal');
      if (!m || m.classList.contains('hidden')) return;
      const items = (e.clipboardData && e.clipboardData.items) || [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          enqueueFilesForRedaction([file]); showToast('Đã nhận ảnh từ clipboard — quẹt che tên BN nếu cần');
        }
      }
    });

    document.addEventListener('click', () => {
      closeFmtPopovers();
      closeSlashMenu();
      if (openMenuId) { openMenuId = null; renderApp(); }
    });
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearchModal(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') { if (!(document.activeElement && document.activeElement.isContentEditable)) { e.preventDefault(); toggleDesktopSidebar(); } }
      else if (e.key === 'Escape') { closeRecordNotesDrawer(); closeSearchModal(); closeNewRecordPicker(); closeClsBuilder(); closeLightbox(); closeMoveModal(); closeFolderModal(); closeNoteModal(); closeRotationModal(); closeBackupModal(); closeConfirmModal(); if (openMenuId) { openMenuId = null; renderApp(); } }
    });

    // Init (hỗ trợ cả index.html và record.html?id=... trên GitHub Pages)
    initFormatDockSymbols();
    applyTheme();
    applyDesktopSidebarState();

    (function initRouteFromUrl() {
      const params = new URLSearchParams(window.location.search);
      const urlId = params.get('id');
      const urlMode = params.get('mode') === 'edit' ? 'edit' : 'read';
      if (window.__IS_RECORD_PAGE__ || urlId) {
        const found = urlId ? getRecordById(urlId) : getActiveCases()[0];
        if (found) {
          activeRecordId = found.id;
          recordMode = urlMode;
          recordSubView = 'main';
          currentView = 'record_detail';
        }
      } else if (window.location.hash && window.location.hash.length > 1) {
        const parts = decodeURIComponent(window.location.hash.slice(1)).split(':');
        if (['dashboard', 'cases', 'notes', 'scores', 'library'].includes(parts[0])) {
          currentView = parts[0];
          if (parts[0] === 'scores' && parts[1]) currentScoreTab = parts[1];
          if (parts[0] === 'library' && parts[1]) currentLibraryTab = parts[1];
        }
      }
      renderApp();
    })();

    // Đăng ký Service Worker cho PWA ngoại tuyến
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  

    // Cầu nối toàn cục cho auth.js, sync.js và cls-upload.js (JavaScript thuần)
    window.HTBA_App = {
      getState: function() { return state; },
      setState: function(next) {
        state = next;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
        renderApp();
      },
      getActiveRecordId: function() { return activeRecordId; },
      getStorageKey: function() { return STORAGE_KEY; },
      addClsImageToBuilder: function(src) {
        clsBuilderImages.push(src);
        renderClsBuilderImages();
      },
      refresh: function() { renderApp(); }
    };
