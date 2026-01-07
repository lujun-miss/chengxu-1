@echo off
echo 正在启动零售小程序商城...
echo.

REM 检查Python是否安装
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到Python，请先安装Python
    echo.
    echo 尝试直接在浏览器中打开...
    start index.html
    pause
    exit /b 1
)

REM 启动HTTP服务器
echo 启动HTTP服务器，端口8000
echo 请在浏览器中访问: http://localhost:8000
echo 按 Ctrl+C 停止服务器
echo.

cd /d "%~dp0"
start http://localhost:8000
python -m http.server 8000

pause