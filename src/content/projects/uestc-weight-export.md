---
name: 'UESTC Weight Export'
description: '电子科大（UESTC）教务系统选课情况与已投权重快照导出工具（独立窗口 GUI / Excel 统计模板）。'
status: 'ACTIVE'
pubDate: '2026-12-23'
stack: ['GUI', 'Excel', 'UESTC']
repoUrl: 'https://github.com/HYW6767/uestc-weight-export'
pinned: false
---
## 起源

选课投权重时，时常感觉手足无措，不知道怎么投权重，和pigeon聊起过这件事啊，意识到我们现需要更多数据作为参考。恰好之前为了使选课系统有更好的可读性，我在fucalos的帮助下，vibe了一个实时爬取选课系统数据的看板，借助这个看板，制作出了这个用于导出权重的工具。

## 使用方法

在默认浏览器没有登录教务系统的情况下（登录了会报错）

将.exe文件打开，在弹出的界面中，选择导出位置，点击导出，这时候程序会拉起默认浏览器，并打开教务系统的登录界面，在登录后便会自动爬取并导出选课的权重。

## 写在最后

感谢pigeon给我的启发。

感谢fucalos在爬取教务系统时给我的帮助。