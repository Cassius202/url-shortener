import { Router } from 'express'
import { protect } from '../middleware/protect'
import { validate } from '../middleware/validate'
import { createUrlSchema } from '../validation/urlValidation'
import { createShortUrl, getMyUrls, deleteShortUrl } from '../controllers/urlControllers'

const router = Router()

router.get('/', protect, getMyUrls)
router.post('/', protect, validate(createUrlSchema), createShortUrl)
router.delete('/:id', protect, deleteShortUrl)

export default router;