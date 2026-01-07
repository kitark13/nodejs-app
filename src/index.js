import path from 'node:path';
// import fs from 'node:fs/promises';

const message = 'Hello Node';

console.log(message);

const somePath = path.join('some_folder', 'some_file.txt');
console.log(somePath);

// на macOS → 'some_folder/some_file.txt'
// на Windows → 'some_folder\\some_file.txt'');

// абсолютний шлях до робочої директорії
const pathToWorkDir = path.join(process.cwd());

// додаємо нові частини до шляху
const pathToFile = path.join(pathToWorkDir, 'some_folder', 'some_file.txt');
console.log(pathToFile);

// macOS → /коренева_папка/some_folder/some_file.txt
// Windows → C:\\коренева_папка\\some_folder\\some_file.txt

// macOS
console.log(path.parse('/home/user/dir/file.txt'));
/*
{
  root: '/',
  dir: '/home/user/dir',
  base: 'file.txt',
  ext: '.txt',
  name: 'file'
}
*/

// Windows
console.log(path.parse('C:\\path\\dir\\file.txt'));
/*
{
  root: 'C:\\',
  dir: 'C:\\path\\dir',
  base: 'file.txt',
  ext: '.txt',
  name: 'file'
}
*/

//  Модуль fs

// const buffer = fs.readFileSync('files.txt');
// console.log(buffer); // <Buffer 48 65 6c 6c 6f ...>

// const data = fs.readFileSync('files.txt', 'utf-8');
// console.log("Вміст файлу:", data); // "Hello"

// без кодування
// const buffer = await fs.readFile('files.txt');
// console.log(buffer);

// з кодуванням
// const data = await fs.readFile('files.txt', 'utf-8');
// console.log('Вміст файлу:', data);

// fs.writeFileSync('output.txt', 'Привіт з Node.js!', 'utf-8');

// await fs.writeFile('output.txt', 'Привіт. Знайомство з Node.js!', 'utf-8');
// console.log('Дані успішно записані у файл.');

// await fs.appendFile('output.txt', '\nЩе один рядок', 'utf-8');
// console.log('Дані успішно додані у файл.');

// await fs.rename('output.txt', 'newfile.txt');
// console.log('Файл успішно перейменовано.');

// await fs.unlink('delete.txt');
// console.log('Файл успішно видалено.');
