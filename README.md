# DevOps Student App

Project mẫu đáp ứng yêu cầu bài tập DevOps cơ bản:
- Backend + Frontend + Database
- Có route `/about` và endpoint `/health`
- Có `.env`, Dockerfile, `docker-compose.yml`
- Có dữ liệu thật lưu trong PostgreSQL
- Có sẵn git history và nhiều branch trong thư mục `.git`

## Công nghệ
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL
- Container: Docker + Docker Compose

## Chức năng
- Xem danh sách công việc từ database
- Thêm công việc mới bằng form
- Trang `/about` hiển thị thông tin sinh viên
- Endpoint `/health` kiểm tra backend đang hoạt động

## Chạy bằng Docker Compose
```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- About page: http://localhost:3000/about
- Backend health: http://localhost:5000/health
- API tasks: http://localhost:5000/api/tasks

## Docker Hub
Bạn cần tự build và push image của backend/frontend lên Docker Hub bằng tài khoản của bạn:
```bash
docker build -t YOUR_DOCKERHUB_USERNAME/devops-student-backend:latest ./backend
docker build -t YOUR_DOCKERHUB_USERNAME/devops-student-frontend:latest ./frontend
docker push YOUR_DOCKERHUB_USERNAME/devops-student-backend:latest
docker push YOUR_DOCKERHUB_USERNAME/devops-student-frontend:latest
```

## Gợi ý commit để nộp bài
Repo đã có sẵn lịch sử commit mẫu. Bạn vẫn nên:
1. sửa `VITE_STUDENT_ID` và `VITE_STUDENT_CLASS` trong `.env`
2. chạy project
3. chụp ảnh minh chứng
4. push lên repo GitHub riêng của bạn
5. push image lên Docker Hub

## Checklist
- [x] Backend + Frontend + Database
- [x] GET + POST API
- [x] `/about`
- [x] `/health`
- [x] `.env` và `.env.example`
- [x] Dockerfile backend
- [x] Dockerfile frontend
- [x] `docker-compose.yml`
- [ ] Push GitHub riêng
- [ ] Push Docker Hub
- [ ] Chụp ảnh minh chứng

## Development notes
- Use Docker Compose to run all services.

- [x] About page includes student info route.
