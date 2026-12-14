// Tạo thư mục www cho Capacitor: chép game và đổi phông Google Fonts thành phông đi kèm để app chạy không cần mạng.
import {readFileSync,writeFileSync,mkdirSync,cpSync,rmSync} from 'node:fs';
rmSync('www',{recursive:true,force:true});mkdirSync('www');
let html=readFileSync('index.html','utf8');
const link=/<link rel="preconnect"[^>]*>\s*<link href="https:\/\/fonts\.googleapis\.com[^>]*>/;
if(!link.test(html))throw new Error('Không tìm thấy thẻ phông Google Fonts trong index.html');
html=html.replace(link,'<style>'+readFileSync('fonts.css','utf8')+'</style>');
writeFileSync('www/index.html',html);cpSync('fonts','www/fonts',{recursive:true});
console.log('Đã tạo www/');
