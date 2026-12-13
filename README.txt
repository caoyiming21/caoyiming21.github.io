个人主页 V2 / GitHub Pages 安装说明

1. 先备份当前仓库的 index.html 和 style.css（Git 历史也可以用于恢复）。
2. 将本压缩包的 index.html、events.html、style.css、script.js 放到原网站发布目录（通常为仓库根目录），覆盖同名文件。
3. 保留现有 resources 文件夹及所有图片和视频，不需要重命名原素材。
4. 将你选好的毕业照片保存为 resources/graduation.jpg。首页会优先使用它；找不到时会尝试原 resources/myimage.jpg。Events 页的毕业照片未上传前显示占位框。
5. 两个视频使用原 resources/exp1.mp4 和 resources/exp2.mp4；文件名及大小写必须一致。
6. 正式入职后，打开 script.js，将 Robot Development Engineer 那行前面的 // 删除。若希望以该身份开头，同时修改 index.html 中 typed 的初始文字与 sr-only 介绍即可。
7. GitHub 和 Email 沿用旧 HTML 的实际链接。旧学校邮箱是否仍可使用请确认。LinkedIn 未提供准确个人链接，故没有添加；可在 index.html 的 socials 区域自行添加。
8. Commit / Push 后，访问原 GitHub Pages 网址检查。无需更换域名。
9. 新项目完成后，在 index.html 中复制整个 <article class="project"> ... </article>，修改编号、标题、简介和视频路径即可。

注意：本包不含原 resources 图片或视频；只提供网页代码。未部署到 GitHub。原网站的独立 Publications 列表按此前讨论不展示，原资料可从 Git 历史保留。Events 中毕业照片路径为新增约定。项目视频标题按照原 HTML 的两个视频 caption 编写。
