import AuditLog from "../models/logsModel.js";
export const createAuditLog = async (data) => {
  return await AuditLog.create({
    ...data,
    timestamp: new Date(),
  });
};