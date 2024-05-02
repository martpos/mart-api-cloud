'use strict';
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
    function adopt(value) {
        return value instanceof P ? value : new P(function (resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator['throw'](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, '__esModule', { value: true });
exports.cloudinaryDelete = void 0;
const libs_1 = require('..\\libs\\index');
const cloudinaryDelete = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const {params} = req;
        const cloudinaryDelete = yield (0, libs_1.cloudinaryDeleteFile)(params.public_id);
        return res.json({
            code: 200,
            message: 'Cloudinary delete successfully',
            cloudinaryDelete
        });
    } catch (error) {
        return res.status(500).json({
            code: 200,
            message: error.message,
            cloudinaryDelete: null
        });
    }
});
exports.cloudinaryDelete = cloudinaryDelete;