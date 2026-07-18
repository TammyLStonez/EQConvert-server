import express from 'express'
import multer from 'multer'
import { convertLatex, processDocx } from './converter.js'

const app = express();
const port = 5000;
const upload = multer({ storage: multer.memoryStorage() })

app.use(express.json())

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.header('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200)
  }

  next()
});

app.post('/convert', (req, res) => {
    const { latex } = req.body
    res.json({ result: convertLatex(latex) })
});

app.post('/convert-docx', upload.single('file'), async (req, res) => {
  try {
    const convertedBuffer = await processDocx(req.file.buffer)

    const originalName = req.file.originalname.replace(/\.docx$/i, '')
    const outputName = `${originalName}-converted.docx`

    res.setHeader('Content-Disposition', `attachment; filename="${outputName}"` )
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
    res.send(convertedBuffer)
  } catch (err) {
    console.error('Error processing .docx file:', err)
    res.status(500).json({ error: 'Error processing .docx file' })
  }
})

app.get('/', (req, res) => {
  res.send('EQConvert API is alive and running!');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});