/**
 * HỆ THỐNG XỬ LÝ GIAO DỊCH - TECHBANK (CHÍNH THỨC)
 */

const transactions = [150, -50, 200, -10, 500, 15000, -200, 300];

// =========================================================================
// NHIỆM VỤ 1: Tính tổng tiền nhận vào (Dùng vòng lặp FOR tự động)
// =========================================================================
function calculateTotalIncome(txnArray) {
    let totalIncome = 0;
    
    for (let i = 0; i < txnArray.length; i++) {
        // Chỉ tính số dương (Khoản tiền thu vào - 収入)
        if (txnArray[i] > 0) {
            totalIncome += txnArray[i];
        }
    }
    return totalIncome;
}

// =========================================================================
// NHIỆM VỤ 2: Phát hiện giao dịch gian lận đầu tiên (Dùng WHILE + BREAK)
// =========================================================================
function detectFirstFraud(txnArray) {
    let hasFraud = false;
    let j = 0;
    
    while (j < txnArray.length) {
        if (txnArray[j] > 10000) {
            console.warn(`🚨 CẢNH BÁO: Phát hiện giao dịch đáng ngờ (${txnArray[j]} USD) tại vị trí index ${j}!`);
            hasFraud = true;
            break; // Thấy một cái là đóng luồng xử lý (ループ脱出) - Cứu nguy CPU ngân hàng!
        }
        j++;
    }
    return hasFraud;
}

// =========================================================================
// NHIỆM VỤ 3: Gửi báo cáo lên Server với cơ chế thử lại (DO-WHILE RETRY)
// =========================================================================
function sendReportWithRetry() {
    let attempts = 0;
    let isSuccess = false;
    const maxAttempts = 3;

    console.log("\n--- BẮT ĐẦU TRUYỀN DỮ LIỆU BÁO CÁO CUỐI NGÀY ---");

    do {
        attempts++;
        console.log(`🔄 Đang kết nối Server lần ${attempts}...`);
        
        // Giả lập tỷ lệ thành công mạng 20% (Math.random() > 0.8)
        isSuccess = Math.random() > 0.8;
        
        if (isSuccess) {
            console.log("🎉 [SUCCESS] Báo cáo đã gửi lên Core Banking thành công!");
        } else {
            console.error(`❌ [ERROR] Kết nối thất bại lần ${attempts}.`);
        }

        // Điều kiện tiếp tục thử lại: Chưa thành công VÀ chưa quá số lần tối đa
    } while (!isSuccess && attempts < maxAttempts);

    return isSuccess;
}

// =========================================================================
// BƯỚC 4: VẬN HÀNH & KIỂM THỬ TRƯỜNG HỢP KHẮC NGHIỆT (EDGE CASES)
// =========================================================================
function runTechBankSystem() {
    console.log("=== ĐỢT KIỂM THỬ 1: MẢNG DỮ LIỆU CHUẨN ===");
    let income = calculateTotalIncome(transactions);
    console.log(`💰 Tổng doanh thu nhận vào hôm nay: ${income} USD`);
    
    let fraudStatus = detectFirstFraud(transactions);
    console.log(`Trạng thái rủi ro hệ thống: ${fraudStatus ? "NGUY HIỂM" : "AN TOÀN"}`);
    
    sendReportWithRetry();

    console.log("\n=== ĐỢT KIỂM THỬ 2: MẢNG SẠCH KHÔNG CÓ GIAN LẬN & TOÀN SỐ ÂM ===");
    const harshData = [-100, -500, -20, 400, -5]; 
    
    let harshIncome = calculateTotalIncome(harshData);
    console.log(`💰 Tổng doanh thu mảng mới: ${harshIncome} USD`); // Chỉ cộng 400
    
    let harshFraudStatus = detectFirstFraud(harshData);
    console.log(`Trạng thái rủi ro mảng mới: ${harshFraudStatus ? "NGUY HIỂM" : "AN TOÀN"}`);
}

runTechBankSystem();