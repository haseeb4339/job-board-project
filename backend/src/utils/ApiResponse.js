// ============================================
// src/utils/ApiResponse.js
// ============================================
class ApiResponse {
    constructor(statusCode, data, message = 'Success') {
      this.success = statusCode < 400;
      this.statusCode = statusCode;
      this.message = message;
      this.data = data;
    }
  
    static ok(data, message) { return new ApiResponse(200, data, message); }
    static created(data, message) { return new ApiResponse(201, data, message); }
  
    send(res) {
      return res.status(this.statusCode).json({
        success: this.success,
        message: this.message,
        data: this.data,
      });
    }
  }
  
  export default ApiResponse;