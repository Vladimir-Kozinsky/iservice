import { EcmDataType, IEngine, SGEField, SGEFieldType, SGERecord, SGEValue } from "../types/types";

export const sortEngines = (enginesArr: IEngine[]) => {
    const engines = [...enginesArr];
    if (engines.length < 2) return engines;
    const sortedEngines = engines.sort((engineA: IEngine, engineB: IEngine) => {
        if (engineB.position && engineA.position) return engineA.position - engineB.position
        return -1
    })
    return sortedEngines
}


export const subtractFH = (from: string | null | undefined, to: string | null | undefined): string => {
    const strToMM = (timeStr: string): number => {
        const tempArr = timeStr.split(":");
        const hh: number = +tempArr[0] * 60;
        const mm: number = +tempArr[1];
        return hh + mm
    }
    const mmToStr = (value: number): string => {
        const hh: number = Math.floor(value / 60);
        const mm: number = Math.abs(value % 60);
        const corrMm = mm > 10 ? mm : '0' + mm
        return `${hh}:` + corrMm
    }
    if (from && to) {
        const tsnNum = strToMM(from);
        const tsnAtlastOverhaulNum = strToMM(to);
        return mmToStr(tsnNum - tsnAtlastOverhaulNum);
    } else {
        return '';
    }
}


export const subtractFC = (from: string | null | undefined, to: string | null | undefined): string => {
    if (from && to) {
        return `${+from - +to}`
    }
    return '';
}

export const subtractDatesFromNow = (from: string | null | undefined): string => {
    if (from) {
        const fromDate = new Date(from);
        const currentDate = new Date();
        const ms = +fromDate - +currentDate;
        const days = Math.ceil(ms / 1000 / 3600 / 24);
        return `${days}`;
    }
    return '';
}

export const checkFHFormat = (str = ''): boolean => {
    const num = parseInt(str.replace(/[^\d]/g, ''))
    if (num.toString().length !== str.length - 1) return false
    if (str[str.length - 3] !== ':') return false;
    if (str[str.length - 2] > '5') return false;
    if (str.length < 4) return false
    if (typeof +str[str.length - 4] !== "number") return false
    if (str.length > 9) return false;
    return true
}

export const checkFCFormat = (str = ''): boolean => {
    const num = parseInt(str.replace(/[^\d]/g, ''))
    if (num.toString().length !== str.length) return false
    if (num > 999999) return false
    if (num < 0) return false
    return true
}

export const calcTime = (depDate: string, startTime: string, endTime: string) => {
    if (!depDate || !startTime || !endTime) return '00:00';
    const startYear = +depDate.split('-')[0];
    const startMonth = +depDate.split('-')[1];
    const startDate = +depDate.split('-')[2];
    const starthh = +startTime.split(':')[0];
    const startmm = +startTime.split(':')[1];
    const start = new Date() as any;
    start.setUTCFullYear(startYear, startMonth, startDate);
    start.setUTCHours(starthh, startmm);

    const endYear = +depDate.split('-')[0];
    const endMonth = +depDate.split('-')[1];
    const endDate = +depDate.split('-')[2];
    const endhh = +endTime.split(':')[0];
    const endmm = +endTime.split(':')[1];
    const end = new Date() as any;
    end.setUTCFullYear(endYear, endMonth, endDate);
    end.setUTCHours(endhh, endmm);

    if (start > end) end.setUTCDate(endDate + 1);
    const totalTimemm = Math.abs((end - start) / 1000 / 60);
    const hh = Math.floor(totalTimemm / 60);
    const mm = totalTimemm % 60;
    return `${hh}:${mm}`
}

export const getCurrentDate = (): string => {
    const date = new Date();
    const today = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
        .format(date);
    return today;
}

export const kgToLbs = (value: string) => {
    return Math.ceil(+value / 0.45359237)
}
export const lbTokg = (value: string) => {
    return Math.floor(+value * 0.45359237)
}
export const ltTogal = (value: string) => {
    return Math.round(+value * 0.26417)
}

export const cutText = (maxLetterNum: number, text: string) => {
    if (!text) return 'N/A'
    if (text.length <= maxLetterNum) return text;
    const cutStr = text.slice(0, maxLetterNum)
    return `${cutStr}...`;
}



// export const cutData = (str: string | undefined | null) => {
//     if (!str) return 'N/A'
//     if (str.length <= 5) return str;
//     const cutStr = str.slice(str.length - 3, str.length)
//     return `...${cutStr}`;
// }

export const calculateDays = (data: [string, number][]): number => {
    if (!data.length) return 0;

    const dates = data.map(item => new Date(item[0]).getTime());

    const minDate = Math.min(...dates);
    const maxDate = Math.max(...dates);

    return Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24));
};



export function parseSGE(content: string): string[][] {
    const lines: string[] = content
        .replace(/^\uFEFF/, "")
        .split(/\r?\n/)
        .map((line: string) => line.trim())
        .filter(Boolean);


    // Определяем разделитель
    const delimiterLine = lines.find((line: string) =>
        line.startsWith("DELIMITER")
    );

    const delimiter: string = delimiterLine
        ? delimiterLine.split("=")[1]?.trim() || "#"
        : "#";

    // Ищем FORMAT
    const formatIndex: number = lines.indexOf("*FORMAT");

    if (formatIndex === -1) {
        throw new Error("SGE: секция FORMAT не найдена");
    }

    const formatLine: string | undefined =
        lines[formatIndex + 1];

    if (!formatLine || formatLine.startsWith("*")) {
        throw new Error("SGE: описание полей отсутствует");
    }

    const formatParts: string[] = formatLine.split(delimiter);

    if (formatParts.length % 2 !== 0) {
        throw new Error("SGE: некорректная структура FORMAT");
    }

    const fields: SGEField[] = [];

    for (let i = 0; i < formatParts.length; i += 2) {
        const name = formatParts[i];
        const type = formatParts[i + 1];

        if (type !== "A" && type !== "I") {
            throw new Error(`SGE: неизвестный тип поля ${type}`);
        }

        fields.push({
            name,
            type: type as SGEFieldType,
        });
    }

    // Извлекаем VALUES
    const records: string[][] = [];

    for (let i = 0; i < lines.length; i++) {
        if (lines[i] !== "*VALUES") continue;

        const valueLine = lines[i + 1];

        if (!valueLine || valueLine.startsWith("*")) {
            throw new Error(
                `SGE: отсутствуют значения после VALUES`
            );
        }

        const values: string[] = valueLine.split(delimiter);



        if (values.length !== fields.length) {
            throw new Error(
                `SGE: ожидалось ${fields.length} значений, ` +
                `получено ${values.length}`
            );
        }

        records.push(values);


        //     const record: Record<string, SGEValue> = {};

        //     fields.forEach((field: SGEField, index: number) => {
        //         const rawValue: string = values[index].trim();

        //         let parsedValue: SGEValue;

        //         if (field.type === "I") {
        //             if (rawValue === "") {
        //                 parsedValue = null;
        //             } else {
        //                 const numericValue = Number(rawValue);

        //                 if (!Number.isFinite(numericValue)) {
        //                     throw new Error(
        //                         `SGE: некорректное число в поле ${field.name}`
        //                     );
        //                 }

        //                 parsedValue = numericValue;
        //             }
        //         } else {
        //             parsedValue = rawValue;
        //         }

        //         record[field.name] = parsedValue;
        //     });

        //     if (
        //         typeof record.AIRID !== "string" ||
        //         typeof record.FPHASE !== "string" ||
        //         typeof record.FDATE !== "string"
        //     ) {
        //         throw new Error(
        //             "SGE: отсутствуют обязательные строковые поля"
        //         );
        //     }

        //     records.push(record as SGERecord);
        // }
    }
    console.log(records)

    return records;
}

export const movingAverage = (
    data: [string, number][],
    windowSize: number = 7
): [string, number | null][] => {

    return data.map((point, index) => {
        const start = Math.max(0, index - Math.floor(windowSize / 2));
        const end = Math.min(
            data.length,
            index + Math.ceil(windowSize / 2)
        );

        const values = data
            .slice(start, end)
            .map(v => v[1])
            .filter(v => v !== null && v !== undefined);

        if (!values.length) {
            return [point[0], null];
        }

        const average =
            values.reduce((sum, v) => sum + v, 0) / values.length;

        return [point[0], average];
    });
};

export function normalizeDate(rawDate: string): string | null {
  const match = rawDate.trim().match(
    /^(\d{2})\.(\d{2})\.(\d{2}|\d{4})$/,
  );

  if (!match) return null;

  const [, day, month, year] = match;

  const fullYear =
    year.length === 2
      ? 2000 + Number(year)
      : Number(year);

  const monthNumber = Number(month);
  const dayNumber = Number(day);

  const date = new Date(
    Date.UTC(fullYear, monthNumber - 1, dayNumber),
  );

  if (
    date.getUTCFullYear() !== fullYear ||
    date.getUTCMonth() + 1 !== monthNumber ||
    date.getUTCDate() !== dayNumber
  ) {
    return null;
  }

  return `${fullYear}-${month}-${day}`;
}