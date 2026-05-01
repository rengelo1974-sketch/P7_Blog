var express = require('express');
var router = express.Router();
var multer = require('multer');
var postCtrl = require('../controllers/post');

var upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }
});

router.param('postId', postCtrl.load);

router.get('/', postCtrl.index);
router.get('/new', postCtrl.new);
router.post('/', upload.single('image'), postCtrl.create);
router.get('/:postId(\\d+)', postCtrl.show);
router.get('/:postId(\\d+)/edit', postCtrl.edit);
router.put('/:postId(\\d+)', upload.single('image'), postCtrl.update);
router.delete('/:postId(\\d+)', postCtrl.destroy);
router.get('/:postId(\\d+)/attachment', postCtrl.attachment);

module.exports = router;
