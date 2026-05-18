var express = require('express');
var router = express.Router();

var ctrlMain = require('../controllers/main');
var ctrlTravlr = require('../controllers/travlr');

router.get('/', ctrlMain.index);
router.get('/travel', ctrlTravlr.travel);

module.exports = router;