'use client';

import Image from 'next/image';

export default function StudentProfile() {
  return (
    <>
      <style jsx global>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', Arial, sans-serif;
          background: linear-gradient(135deg, #e0eafc, #cfdef3);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card {
          width: 380px;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          margin: 20px;
        }

        .header {
          height: 140px;
          background: linear-gradient(to right, #4f46e5, #7c3aed);
          position: relative;
        }

        .avatar {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          border: 8px solid white;
          position: absolute;
          bottom: -70px;
          left: 50%;
          transform: translateX(-50%);
          object-fit: cover;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        .content {
          padding: 80px 30px 40px;
          text-align: center;
        }

        .name {
          font-size: 28px;
          font-weight: bold;
          color: #1f2937;
          margin: 0 0 8px 0;
        }

        .title {
          color: #6b7280;
          font-size: 16px;
          margin-bottom: 24px;
        }

        .student-id {
          font-size: 24px;
          font-weight: bold;
          color: #4f46e5;
          margin: 20px 0;
        }

        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin: 24px 0;
        }

        .info-box {
          background: #f8fafc;
          padding: 16px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .info-box.cse {
          background: #eef2ff;
          border-color: #c7d2fe;
        }

        .label {
          font-size: 13px;
          color: #64748b;
          margin-bottom: 4px;
        }

        .value {
          font-weight: 600;
          color: #1e293b;
        }

        .badges {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 20px;
        }

        .badge {
          padding: 8px 16px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 500;
        }

        .badge.secondary {
          background: #e2e8f0;
          color: #475569;
        }

        .badge.primary {
          background: #4f46e5;
          color: white;
        }
      `}</style>

      <div className="card">
        <div className="header">
          <Image
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Manaswini&backgroundColor=ffdfbf"
            alt="Manaswini Nelakurthi"
            width={140}
            height={140}
            className="avatar"
          />
        </div>

        <div className="content">
          <h1 className="name">Manaswini Nelakurthi</h1>
          <p className="title">Computer Science Engineering Student</p>

          <div className="student-id">2400031882</div>

          <div className="info-grid">
            <div className="info-box">
              <div className="label">University</div>
              <div className="value">KL University</div>
            </div>
            <div className="info-box cse">
              <div className="label">Department</div>
              <div className="value">CSE</div>
            </div>
          </div>

          <div className="badges">
            <span className="badge secondary">B.Tech 2024-2028</span>
            <span className="badge primary">Computer Science</span>
          </div>
        </div>
      </div>
    </>
  );
}